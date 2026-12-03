import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AclSchema,
  AuthenticationTokenSchema,
  CustomerJWTSchema,
  CustomerLinkSchema,
  ResourceIdSchema,
  ServerTimestampSchema,
} from '../components'

export const getAuthenticationTokens = os
  .route({
    method: 'GET',
    path: '/authentication-tokens',
    tags: ['Customer Authentication'],
    summary: 'Retrieve a list of auth tokens',
    description: 'Retrieve a list of auth tokens.\n',
    successDescription: 'A list of auth tokens was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(AuthenticationTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticationTokens = os
  .route({
    method: 'POST',
    path: '/authentication-tokens',
    tags: ['Customer Authentication'],
    summary: 'Login',
    description: 'Login a customer.\n',
    successStatus: 201,
    successDescription: 'Login successful.',
  })
  .input(AuthenticationTokenSchema)
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationTokensToken = os
  .route({
    method: 'GET',
    path: '/authentication-tokens/{token}',
    tags: ['Customer Authentication'],
    summary: 'Verify',
    description: 'Verify an authentication token.\n',
    successDescription: 'Authentication Token was verified.',
  })
  .input(type({ token: type('string') }))
  .output(AuthenticationTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticationTokensToken = os
  .route({
    method: 'DELETE',
    path: '/authentication-tokens/{token}',
    tags: ['Customer Authentication'],
    summary: 'Logout a customer',
    description: 'Logout a customer.\n',
    successStatus: 204,
    successDescription: 'Customer was logged out.',
  })
  .input(type({ token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticationTokensTokenExchange = os
  .route({
    method: 'POST',
    path: '/authentication-tokens/{token}/exchange',
    tags: ['Customer Authentication'],
    summary: 'Exchange',
    description:
      'Exchange Authentication Token for JWT.\n\nIt will also invalidate an Authentication Token by default (so it can only be exchanged once).\n',
    successStatus: 201,
    successDescription: 'Authentication Token exchanged for JWT.',
  })
  .input(
    type({
      token: type('string'),
      '_links?': type(type(CustomerLinkSchema).array())
        .and(type('unknown[] >= 1'))
        .describe('The links related to resource.'),
      'acl?': AclSchema,
      'createdTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Session created time.'),
      'customClaims?': type('unknown'),
      'customerId?': ResourceIdSchema.describe("The customer's ID."),
      'expiredTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Session expired time. Defaults to one hour.'),
      'id?': ResourceIdSchema.describe('The session identifier string.'),
      'invalidate?': type('boolean').describe('Whether to invalidate token after exchange or not.'),
      'oneTimePassword?': type('string')
        .and(/^[0-9]{6}$/)
        .describe('The one time password sent via an email. Should contain digits only.'),
      'type?': type("'customer'").describe('Session type.'),
      'updatedTime?': ServerTimestampSchema.describe('Session updated time.'),
    }),
  )
  .output(CustomerJWTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
