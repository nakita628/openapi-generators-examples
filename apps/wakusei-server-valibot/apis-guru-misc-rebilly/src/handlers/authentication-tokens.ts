import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(AuthenticationTokenSchema))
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
  .input(v.object({ token: v.string() }))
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
  .input(v.object({ token: v.string() }))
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
    v.object({
      token: v.string(),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(CustomerLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      acl: v.optional(AclSchema),
      createdTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Session created time.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      customClaims: v.optional(
        v.pipe(
          v.any(),
          v.metadata({
            examples: [
              {
                documents: ['identity-proof', 'address-proof'],
                redirectUrl: 'https://mywebsite.com',
              },
            ],
          }),
        ),
      ),
      customerId: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description("The customer's ID."),
          v.metadata({ readOnly: true }),
        ),
      ),
      expiredTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Session expired time. Defaults to one hour.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          ResourceIdSchema,
          v.description('The session identifier string.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      invalidate: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to invalidate token after exchange or not.'),
          v.metadata({ examples: [true], writeOnly: true }),
        ),
      ),
      oneTimePassword: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
          v.description('The one time password sent via an email. Should contain digits only.'),
          v.metadata({ examples: ['123456'], writeOnly: true }),
        ),
      ),
      type: v.optional(
        v.pipe(
          v.literal('customer'),
          v.description('Session type.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      updatedTime: v.optional(
        v.pipe(ServerTimestampSchema, v.description('Session updated time.')),
      ),
    }),
  )
  .output(CustomerJWTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
