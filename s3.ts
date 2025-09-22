import AWS from 'aws-sdk'

export const s3Client = new AWS.S3({
  endpoint: process.env.S3_ENDPOINT || 'https://nyc3.digitaloceanspaces.com',
  region: process.env.S3_REGION || 'nyc3',
  accessKeyId: process.env.S3_ACCESS_KEY,
  secretAccessKey: process.env.S3_SECRET_KEY,
  signatureVersion: 'v4',
})