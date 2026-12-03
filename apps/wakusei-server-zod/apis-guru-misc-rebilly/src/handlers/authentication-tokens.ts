import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(AuthenticationTokenSchema))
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
  .input(z.object({ token: z.string() }))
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
  .input(z.object({ token: z.string() }))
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
    z.object({
      token: z.string(),
      _links: z
        .array(CustomerLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      acl: AclSchema.exactOptional(),
      createdTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Session created time.', readOnly: true })
        .exactOptional(),
      customClaims: z
        .any()
        .meta({
          examples: [
            {
              documents: ['identity-proof', 'address-proof'],
              redirectUrl: 'https://mywebsite.com',
            },
          ],
        })
        .exactOptional(),
      customerId: ResourceIdSchema.meta({
        description: "The customer's ID.",
        readOnly: true,
      }).exactOptional(),
      expiredTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Session expired time. Defaults to one hour.' })
        .exactOptional(),
      id: ResourceIdSchema.meta({
        description: 'The session identifier string.',
        readOnly: true,
      }).exactOptional(),
      invalidate: z
        .boolean()
        .default(true)
        .meta({
          description: 'Whether to invalidate token after exchange or not.',
          examples: [true],
          writeOnly: true,
        })
        .exactOptional(),
      oneTimePassword: z
        .string()
        .regex(/^[0-9]{6}$/)
        .meta({
          description: 'The one time password sent via an email. Should contain digits only.',
          examples: ['123456'],
          writeOnly: true,
        })
        .exactOptional(),
      type: z
        .literal('customer')
        .meta({ description: 'Session type.', readOnly: true })
        .exactOptional(),
      updatedTime: ServerTimestampSchema.meta({
        description: 'Session updated time.',
      }).exactOptional(),
    }),
  )
  .output(CustomerJWTSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
