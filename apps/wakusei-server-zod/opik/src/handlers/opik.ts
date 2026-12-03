import { os } from '@orpc/server'
import { ValidatedTokenSchema } from '../components'

export const postOpikAuthOauth = os
  .route({
    method: 'POST',
    path: '/opik/auth-oauth',
    tags: ['MCP OAuth'],
    summary: 'Validate OAuth Access Token',
    description: 'Introspects a bearer access token and returns the identity it resolves to',
    successDescription: 'Validated token identity',
  })
  .output(ValidatedTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
