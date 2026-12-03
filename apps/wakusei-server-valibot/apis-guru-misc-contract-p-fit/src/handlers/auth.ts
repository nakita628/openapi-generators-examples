import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  APIKeyModelSchema,
  APIKeyRequestSchema,
  AuthModelSchema,
  ResetPasswordModelPostSchema,
  TokenModelBaseSchema,
  TokenReplyModelSchema,
  TokenRoleModelSchema,
} from '../components'

export const postAuth = os
  .route({
    method: 'POST',
    path: '/auth',
    tags: ['auth'],
    summary: 'Login and retrieve a JWT Token',
    description:
      'Login with the provided credentials (POST data) and return a JWT Token for this user.',
    successDescription: 'Success',
  })
  .input(AuthModelSchema)
  .output(TokenReplyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthApiKey = os
  .route({
    method: 'GET',
    path: '/auth/api-key',
    tags: ['auth'],
    summary: 'Get all API-Key',
    description: '**Permission required:** view_api_keys',
    successDescription: 'Success',
  })
  .output(v.array(APIKeyModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthApiKey = os
  .route({
    method: 'POST',
    path: '/auth/api-key',
    tags: ['auth'],
    summary: 'Create a new API Key',
    description:
      'API Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(APIKeyRequestSchema)
  .output(APIKeyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthApiKeyInboxInboxId = os
  .route({
    method: 'GET',
    path: '/auth/api-key/inbox/{inbox_id}',
    tags: ['auth'],
    summary: 'Get all API-Keys for this inbox',
    description: '**Permission required:** view_api_keys',
    successDescription: 'Success',
  })
  .input(v.object({ inbox_id: v.string() }))
  .output(v.array(APIKeyModelSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthApiKeyInboxInboxId = os
  .route({
    method: 'POST',
    path: '/auth/api-key/inbox/{inbox_id}',
    tags: ['auth'],
    summary: 'Create a new API Key on inbox level',
    description:
      'The requesting user needs to have inbox level permissions\n\nAPI Keys are simple randomly generated strings bound to roles that grant access to resources.\n\nEvery API Key maps to attributes defining its validity and can be revoked at any time.\n\nAPI Key can be passed in the **X-API-Key** HTTP Header and in the querystring **&api_key=**\n\n\n**Permission required:** edit_backend_settings',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(
    v.object({
      inbox_id: v.string(),
      active: v.optional(v.pipe(v.boolean(), v.description('Is the API Key active or not'))),
      expire_at: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expiration date'),
        ),
      ),
      roles: v.pipe(
        v.array(TokenRoleModelSchema),
        v.description('Roles to grant to this token bearer'),
      ),
      user: v.pipe(v.string(), v.description('User to give to the bearer')),
    }),
  )
  .output(APIKeyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthApiKeyKey = os
  .route({
    method: 'GET',
    path: '/auth/api-key/{key}',
    tags: ['auth'],
    summary: 'Get details of an API-Key',
    description: '**Permission required:** view_api_keys',
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string() }))
  .output(APIKeyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthApiKeyKey = os
  .route({
    method: 'DELETE',
    path: '/auth/api-key/{key}',
    tags: ['auth'],
    summary: 'Delete an API Key',
    description:
      "Completely remove an API Key, thus disabling it. The token won't be recoverable\n\n**Permission required:** edit_backend_settings",
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthApiKeyKey = os
  .route({
    method: 'PATCH',
    path: '/auth/api-key/{key}',
    tags: ['auth'],
    summary: 'Edit an API-Key',
    description:
      "**roles** can't be modified after creation: you need to create a new token if you want other roles.\n\n**Permission required:** edit_backend_settings",
    successDescription: 'Success',
  })
  .input(v.object({ key: v.string() }))
  .output(APIKeyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthEphemeral = os
  .route({
    method: 'POST',
    path: '/auth/ephemeral',
    tags: ['auth'],
    summary: 'Create a new ephemeral token',
    description:
      'Ephemeral tokens are short lived tokens that can be used to temporary grant access to resources.',
    successStatus: 201,
    successDescription: 'Success',
  })
  .output(TokenReplyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthGetJWT = os
  .route({
    method: 'POST',
    path: '/auth/get_JWT',
    tags: ['auth'],
    summary: 'Create a new JWT Token',
    description:
      '## This endpoint is *deprecated* : use /auth/ephemeral and /auth/token instead\n\nThis endpoint requires authentication and requires the user to have the role **edit_users**: you can\nthen request a JWT on behalf of another user, specified in the request **username** attribute.\n\nThis endpoint has 2 modes depending on the presence or absence of the *roles* attribute in the request\ndata:\n\n## Regular token\n\nWhen sending only a **username**: a regular JWT Token bound to the given user is created and returned.\n\n## Temporary token\n\nWhen sending **username** AND a list **roles** of **role** (defined by the UID, optional the inbox to restrict access to):\na temporary token is created that will behave like a regular user with the given roles until the access token expires.\n\n**Permission required:** edit_users',
    deprecated: true,
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(TokenModelBaseSchema)
  .output(TokenReplyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthResetPassword = os
  .route({
    method: 'POST',
    path: '/auth/reset_password',
    tags: ['auth'],
    summary: 'Reset the user password',
    successStatus: 204,
  })
  .input(ResetPasswordModelPostSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthToken = os
  .route({
    method: 'POST',
    path: '/auth/token',
    tags: ['auth'],
    summary: 'Create a new token',
    description:
      'Bearer tokens can be used to authenticated without session or without sending credentials.\n\nIf the user making the request has sufficient privileges, he is allowed to create a token on behalf of another user.\nOtherwise only a token for the request current user is allowed.\n\n\n**Permission required:** edit_users',
    successStatus: 201,
    successDescription: 'Success',
  })
  .input(TokenModelBaseSchema)
  .output(TokenReplyModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
