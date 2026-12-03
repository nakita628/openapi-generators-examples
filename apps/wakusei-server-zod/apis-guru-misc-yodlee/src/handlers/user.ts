import { os } from '@orpc/server'
import * as z from 'zod'
import { UpdateUserRequestSchema, UserRequestSchema } from '../components'

export const getUser = os
  .route({
    method: 'GET',
    path: '/user',
    tags: ['User'],
    summary: 'Get User Details',
    description:
      'The get user details service is used to get the user profile information and the application preferences set at the time of user registration.<br>',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUser = os
  .route({
    method: 'PUT',
    path: '/user',
    tags: ['User'],
    summary: 'Update User Details',
    description:
      'The update user details service is used to update user details like name, address, currency preference, etc.<br>Currency provided in the input will be respected in the <a href="https://developer.yodlee.com/api-reference#tag/Derived">derived</a> services and the amount fields in the response will be provided in the preferred currency.<br>The HTTP response code is 204 (Success without content). <br>',
    successStatus: 204,
  })
  .input(UpdateUserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUserAccessTokens = os
  .route({
    method: 'GET',
    path: '/user/accessTokens',
    tags: ['User'],
    summary: 'Get Access Tokens',
    description:
      'The Get Access Tokens service is used to retrieve the access tokens for the application id(s) provided.<br>URL in the response can be used to launch the application for which token is requested.<br><br><b>Note:</b> <li>This endpoint is deprecated for customers using the API Key-based authentication and is applicable only to customers who use the SAML-based authentication.<br>',
  })
  .input(z.object({ appIds: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserLogout = os
  .route({
    method: 'POST',
    path: '/user/logout',
    tags: ['User'],
    summary: 'User Logout',
    description:
      '<b>Deprecated</b>: This endpoint is deprecated for API Key-based authentication. The user logout service allows the user to log out of the application.<br>The service does not return a response body. The HTTP response code is 204 (Success with no content).<br>',
    successStatus: 204,
    successDescription: 'Logout successful',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserRegister = os
  .route({
    method: 'POST',
    path: '/user/register',
    tags: ['User'],
    summary: 'Register User',
    description:
      'The register user service is used to register a user in Yodlee.<br>The loginName cannot include spaces and must be between 3 and 150 characters.<br>locale passed must be one of the supported locales for the customer. <br>Currency provided in the input will be respected in the derived services and the amount fields in the response will be provided in the preferred currency.<br>userParam is accepted as a body parameter. <br><br><b>Note:</b> <li>The content type has to be passed as application/json for the body parameter.</li>',
    successDescription: 'Login Successful',
  })
  .input(UserRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUserSamlLogin = os
  .route({
    method: 'POST',
    path: '/user/samlLogin',
    tags: ['User'],
    summary: 'Saml Login',
    description:
      "The SAML login service is used to authenticate system users with a SAML response.<br>A new user will be created with the input provided if that user isn't already in the system.<br>For existing users, the system will make updates based on changes or new information.<br>When authentication is successful, a user session token is returned.<br><br><b>Note:</b> <li>The content type has to be passed as application/x-www-form-urlencoded. <li>issuer, source and samlResponse should be passed as body parameters.</li>",
  })
  .input(
    z.object({ issuer: z.string(), samlResponse: z.string(), source: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUserUnregister = os
  .route({
    method: 'DELETE',
    path: '/user/unregister',
    tags: ['User'],
    summary: 'Delete User',
    description:
      'The delete user service is used to delete or unregister a user from Yodlee. <br>Once deleted, the information related to the users cannot be retrieved. <br>The HTTP response code is 204 (Success without content)<br>',
    successStatus: 204,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
