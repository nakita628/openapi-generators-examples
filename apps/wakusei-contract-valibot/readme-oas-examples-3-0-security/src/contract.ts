import { oc } from '@orpc/contract'

export const contract = {
  getAnythingApiKey: oc.route({
    method: 'GET',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Query parameter',
    description: '`apiKey` auth will be supplied within an `apiKey` query parameter.',
  }),
  postAnythingApiKey: oc.route({
    method: 'POST',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Cookie',
    description: '`apiKey` auth will be supplied within an `api_key` cookie.',
  }),
  putAnythingApiKey: oc.route({
    method: 'PUT',
    path: '/anything/apiKey',
    tags: ['API Key'],
    summary: 'Header',
    description: '`apiKey` auth will be supplied within an `X-API-KEY` header.',
  }),
  postAnythingBasic: oc.route({
    method: 'POST',
    path: '/anything/basic',
    tags: ['HTTP'],
    summary: 'Basic',
    description:
      'Authentication credentials will be supplied within a `Basic` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
  }),
  postAnythingBearer: oc.route({
    method: 'POST',
    path: '/anything/bearer',
    tags: ['HTTP'],
    summary: 'Bearer',
    description:
      'Authentication credentials will be supplied within a `Bearer` `Authorization` header.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample',
  }),
  putAnythingBearer: oc.route({
    method: 'PUT',
    path: '/anything/bearer',
    tags: ['HTTP'],
    summary: 'Bearer (`jwt` format)',
    description:
      "Authentication credentials will be supplied within a `Bearer` `Authorization` header, but its data should be controlled as a JWT.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#basic-authentication-sample\n\n> ℹ️\n> We currently do not support any special handling for this so they're handled as a standard `Bearer` authentication token.",
  }),
  getAnythingOauth2: oc.route({
    method: 'GET',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (authorizationCode flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  }),
  postAnythingOauth2: oc.route({
    method: 'POST',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (all flow types)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  }),
  putAnythingOauth2: oc.route({
    method: 'PUT',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (clientCredentials flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  }),
  deleteAnythingOauth2: oc.route({
    method: 'DELETE',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (password flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  }),
  patchAnythingOauth2: oc.route({
    method: 'PATCH',
    path: '/anything/oauth2',
    tags: ['OAuth 2'],
    summary: 'General support (implicit flow type)',
    description:
      '> ℹ️\n> We currently do not handle OAuth 2 authentication flows so if an operation has an `oauth2` requirement we assume that the user, or the projects JWT, has a qualified `bearer` token and will use that.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#fixed-fields-23',
  }),
  postAnythingOpenIdConnect: oc.route({
    method: 'POST',
    path: '/anything/openIdConnect',
    tags: ['OpenID Connect'],
    summary: 'General support',
    description: '🚧 This is not supported.',
  }),
  postAnythingNoAuth: oc.route({
    method: 'POST',
    path: '/anything/no-auth',
    tags: ['Other'],
    summary: 'No auth requirements',
    description: 'This operation does not have any authentication requirements.',
  }),
  getAnythingOptionalAuth: oc.route({
    method: 'GET',
    path: '/anything/optional-auth',
    tags: ['Other'],
    summary: 'Optional auth',
    description:
      'The `apiKey` query parameter auth on this operation is optional.\n\nhttps://github.com/OAI/OpenAPI-Specification/blob/main/versions/3.0.3.md#security-requirement-object',
  }),
  postStatus401: oc.route({
    method: 'POST',
    path: '/status/401',
    tags: ['Other'],
    summary: 'Forced invalid authentication',
    description:
      'This endpoint requires an authentication header but making any request to it will forcefully return a 401 status code for invalid auth.',
    successStatus: 201,
  }),
}
