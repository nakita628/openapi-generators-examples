import { os } from '@orpc/server'
import { UserInfoGetResponseSchema } from '../components'

export const getUserinfo = os
  .route({
    method: 'GET',
    path: '/userinfo',
    tags: ['OAuth2'],
    summary: 'Return the identity of the authenticated user (OIDC UserInfo)',
    successDescription: 'Response',
  })
  .output(UserInfoGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
