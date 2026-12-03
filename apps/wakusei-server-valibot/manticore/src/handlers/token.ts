import { os } from '@orpc/server'
import { TokenRequestSchema, TokenResponseSchema } from '../components'

export const postToken = os
  .route({
    method: 'POST',
    path: '/token',
    tags: ['Utils'],
    summary: 'Create or rotate a bearer token',
    description:
      'Create or rotate a bearer token for the authenticated HTTP user.\nRequires HTTP Basic authentication with a Manticore user name and password. The endpoint returns the raw token.\nExample:\n\n  ```\n  curl -u admin:password -X POST http://127.0.0.1:9308/token -d "{}"\n  ```\n',
    successDescription: 'Bearer token created or rotated successfully',
  })
  .input(TokenRequestSchema)
  .output(TokenResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
