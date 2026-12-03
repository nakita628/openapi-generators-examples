import { os } from '@orpc/server'
import {
  CreateMobileAuthorizationCodeRequestSchema,
  CreateMobileAuthorizationCodeResponseSchema,
} from '../components'

export const postMobileAuthorizationCode = os
  .route({
    method: 'POST',
    path: '/mobile/authorization-code',
    tags: ['MobileAuthorization'],
    summary: 'CreateMobileAuthorizationCode',
    description:
      'Generates code to authorize a mobile application to connect to a Square card reader\n\nAuthorization codes are one-time-use and expire __60 minutes__ after being issued.\n\n__Important:__ The `Authorization` header you provide to this endpoint must have the following format:\n\n```\nAuthorization: Bearer ACCESS_TOKEN\n```\n\nReplace `ACCESS_TOKEN` with a\n[valid production authorization credential](https://developer.squareup.com/docs/build-basics/access-tokens).',
    successDescription: 'Success',
  })
  .input(CreateMobileAuthorizationCodeRequestSchema)
  .output(CreateMobileAuthorizationCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
