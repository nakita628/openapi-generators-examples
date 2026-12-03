import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AccessTokenSchema,
  DeviceApprovalResponseSchema,
  DeviceResponseSchema,
  IntrospectResponseSchema,
  UserinfoResponseSchema,
} from '../components'

export const postOauth2DeviceApprove = os
  .route({
    method: 'POST',
    path: '/oauth2/device/approve',
    description: 'Approve a device grant. OR Approve a device grant.',
    successDescription: 'Success',
  })
  .output(DeviceApprovalResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2DeviceUserCode = os
  .route({
    method: 'POST',
    path: '/oauth2/device/user-code',
    description:
      'Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant. OR Retrieve a user_code that is part of an in-progress Device Authorization Grant.  This API is useful if you want to build your own login workflow to complete a device grant.  This request will require an API key.',
    successDescription: 'Success',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2DeviceValidate = os
  .route({
    method: 'GET',
    path: '/oauth2/device/validate',
    description:
      'Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant. OR Validates the end-user provided user_code from the user-interaction of the Device Authorization Grant. If you build your own activation form you should validate the user provided code prior to beginning the Authorization grant.',
    successDescription: 'Success',
  })
  .input(z.object({ user_code: z.string().exactOptional(), client_id: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2DeviceAuthorize = os
  .route({
    method: 'POST',
    path: '/oauth2/device_authorize',
    description:
      'Start the Device Authorization flow using a request body OR Start the Device Authorization flow using form-encoded parameters',
    successDescription: 'Success',
  })
  .output(DeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Introspect = os
  .route({
    method: 'POST',
    path: '/oauth2/introspect',
    description:
      'Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the Client Credentials Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant. OR Inspect an access token issued as the result of the User based grant such as the Authorization Code Grant, Implicit Grant, the User Credentials Grant or the Refresh Grant.',
    successDescription: 'Success',
  })
  .output(IntrospectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOauth2Token = os
  .route({
    method: 'POST',
    path: '/oauth2/token',
    description:
      'Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange User Credentials for a Token. If you will be using the Resource Owner Password Credential Grant, you will make a request to the Token endpoint to exchange the user’s email and password for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchange a Refresh Token for an Access Token. If you will be using the Refresh Token Grant, you will make a request to the Token endpoint to exchange the user’s refresh token for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code and code_verifier for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint and a code_verifier for an access token. OR Exchanges an OAuth authorization code for an access token. Makes a request to the Token endpoint to exchange the authorization code returned from the Authorize endpoint for an access token. OR Make a Client Credentials grant request to obtain an access token. OR Make a Client Credentials grant request to obtain an access token.',
    successDescription: 'Success',
  })
  .output(AccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOauth2Userinfo = os
  .route({
    method: 'GET',
    path: '/oauth2/userinfo',
    description:
      'Call the UserInfo endpoint to retrieve User Claims from the access token issued by FusionAuth.',
    successDescription: 'Success',
  })
  .output(UserinfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
