import crypto from 'crypto'

interface CCBillConfig {
  accountNumber: string
  subAccountNumber: string
  formName: string
  salt: string
  mode: 'sandbox' | 'production'
}

const config: CCBillConfig = {
  accountNumber: process.env.CCBILL_ACCOUNT_NUMBER || '',
  subAccountNumber: process.env.CCBILL_SUBACCOUNT_NUMBER || '',
  formName: process.env.CCBILL_FORM_NAME || '',
  salt: process.env.CCBILL_SALT || '',
  mode: (process.env.CCBILL_MODE as 'sandbox' | 'production') || 'sandbox',
}

export function generateCCBillUrl(params: {
  userId: string
  subscriptionType: string
  price: number
  returnUrl: string
  cancelUrl: string
}) {
  const baseUrl = config.mode === 'sandbox' 
    ? 'https://sandbox.ccbill.com'
    : 'https://bill.ccbill.com'

  const formDigest = crypto
    .createHash('md5')
    .update(`${params.price.toFixed(2)}${config.salt}`)
    .digest('hex')

  const url = new URL(`${baseUrl}/jpost/signup.cgi`)
  url.searchParams.set('clientAccnum', config.accountNumber)
  url.searchParams.set('clientSubacc', config.subAccountNumber)
  url.searchParams.set('formName', config.formName)
  url.searchParams.set('username', params.userId)
  url.searchParams.set('password', Math.random().toString(36).substring(2, 15))
  url.searchParams.set('subscriptionTypeId', params.subscriptionType)
  url.searchParams.set('price', params.price.toFixed(2))
  url.searchParams.set('returnurl', params.returnUrl)
  url.searchParams.set('cancelurl', params.cancelUrl)
  url.searchParams.set('formDigest', formDigest)

  return url.toString()
}

export function verifyCCBillWebhook(signature: string, payload: string) {
  const expectedSignature = crypto
    .createHmac('sha256', config.salt)
    .update(payload)
    .digest('hex')

  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  )
}

export function parseCCBillWebhook(body: any) {
  return {
    eventType: body.eventType,
    subscriptionId: body.subscriptionId,
    transactionId: body.transactionId,
    userId: body.username,
    amount: parseFloat(body.price),
    status: body.status,
    timestamp: new Date(body.timestamp),
  }
}