import { os } from '@orpc/server'
import { AuthenticationTokenSchema, StsAuthRequestSchema } from '../components'

export const postStsLogin = os
  .route({
    method: 'POST',
    path: '/sts/login',
    tags: ['experimental'],
    summary: 'perform a login with STS',
    successDescription: 'successful STS login',
  })
  .input(StsAuthRequestSchema)
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
