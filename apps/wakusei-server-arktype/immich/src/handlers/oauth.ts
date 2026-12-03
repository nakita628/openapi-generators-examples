import { os } from '@orpc/server'
import {
  LoginResponseDtoSchema,
  OAuthAuthorizeResponseDtoSchema,
  OAuthCallbackDtoSchema,
  OAuthConfigDtoSchema,
  UserAdminResponseDtoSchema,
} from '../components'

export const postOauthAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth/authorize',
    tags: ['Authentication'],
    summary: 'Start OAuth',
    description: 'Initiate the OAuth authorization process.',
    successStatus: 201,
  })
  .input(OAuthConfigDtoSchema)
  .output(OAuthAuthorizeResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthBackchannelLogout = os
  .route({
    method: 'POST',
    path: '/oauth/backchannel-logout',
    tags: ['Authentication'],
    summary: 'Backchannel OAuth logout',
    description:
      'Logout the OAuth account and invalidate the session specified by the sid claim or all sessions if the sid claim is not present.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthCallback = os
  .route({
    method: 'POST',
    path: '/oauth/callback',
    tags: ['Authentication'],
    summary: 'Finish OAuth',
    description:
      'Complete the OAuth authorization process by exchanging the authorization code for a session token.',
    successStatus: 201,
  })
  .input(OAuthCallbackDtoSchema)
  .output(LoginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthLink = os
  .route({
    method: 'POST',
    path: '/oauth/link',
    tags: ['Authentication'],
    summary: 'Link OAuth account',
    description: 'Link an OAuth account to the authenticated user.',
  })
  .input(OAuthCallbackDtoSchema)
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauthMobileRedirect = os
  .route({
    method: 'GET',
    path: '/oauth/mobile-redirect',
    tags: ['Authentication'],
    summary: 'Redirect OAuth to mobile',
    description:
      'Requests to this URL are automatically forwarded to the mobile app, and is used in some cases for OAuth redirecting.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauthUnlink = os
  .route({
    method: 'POST',
    path: '/oauth/unlink',
    tags: ['Authentication'],
    summary: 'Unlink OAuth account',
    description: 'Unlink the OAuth account from the authenticated user.',
  })
  .output(UserAdminResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
