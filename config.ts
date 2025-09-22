import 'dotenv/config';

export const config = {
  port: Number(process.env.PORT || 8080),
  gradientKey: process.env.GRADIENT_API_KEY || '',
  spaces: {
    endpoint: process.env.SPACES_ENDPOINT || '',
    key: process.env.SPACES_KEY || '',
    secret: process.env.SPACES_SECRET || '',
    bucket: process.env.SPACES_BUCKET || 'deepdollz-artifacts'
  },
  mcp: {
    url: process.env.MCP_PLAYWRIGHT_URL || '',
    token: process.env.MCP_PLAYWRIGHT_TOKEN || ''
  },
  admin: {
    url: process.env.DD_ADMIN_URL || '',
    user: process.env.DD_TEST_USER || '',
    pass: process.env.DD_TEST_PASS || ''
  }
};
