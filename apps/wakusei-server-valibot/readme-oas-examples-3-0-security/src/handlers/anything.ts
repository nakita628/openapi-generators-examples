import { os } from '@orpc/server'

export const getAnythingApiKey = os
  .route({
    method: 'GET',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Query parameter',
    description: '`apiKey` auth will be supplied within an `apiKey` query parameter.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingApiKey = os
  .route({
    method: 'POST',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Cookie',
    description: '`apiKey` auth will be supplied within an `api_key` cookie.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingApiKey = os
  .route({
    method: 'PUT',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Header',
    description: '`apiKey` auth will be supplied within an `X-API-KEY` header.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingBasic = os
  .route({
    method: 'POST',
    path: '/anything/basic',
    tags: ['HTTP'],
    summary: 'Basic',
    description:
      'Authentication credentials will be supplied within a `Basic` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingBearer = os
  .route({
    method: 'POST',
    path: '/anything/bearer',
    tags: ['HTTP'],
    summary: 'Bearer',
    description:
      'Authentication credentials will be supplied within a `Bearer` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingBearer = os
  .route({
    method: 'PUT',
    path: '/anything/bearer',
    tags: ['HTTP'],
    summary: 'Bearer (`jwt` format)',
    description:
      "Authentication credentials will be supplied within a `Bearer` `Authorization` header, but its data should be controlled as a JWT.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample\n\n> ℹ️\n> We currently do not support any special handling for this so they're handled as a standard `Bearer` authentication token.",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingOauth2 = os
  .route({
    method: 'GET',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (authorizationCode flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOauth2 = os
  .route({
    method: 'POST',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (all flow types)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAnythingOauth2 = os
  .route({
    method: 'PUT',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (clientCredentials flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAnythingOauth2 = os
  .route({
    method: 'DELETE',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (password flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAnythingOauth2 = os
  .route({
    method: 'PATCH',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (implicit flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingOpenIdConnect = os
  .route({
    method: 'POST',
    path: '/anything/openIdConnect',
    tags: ['OpenID Connect'],
    summary: 'General support',
    description: '🚧 This is not supported.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAnythingNoAuth = os
  .route({
    method: 'POST',
    path: '/anything/no-auth',
    tags: ['Other'],
    summary: 'No auth requirements',
    description: 'This operation does not have any authentication requirements.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAnythingOptionalAuth = os
  .route({
    method: 'GET',
    path: '/anything/optional-auth',
    tags: ['Other'],
    summary: 'Optional auth',
    description:
      'The `apiKey` query parameter auth on this operation is optional.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
