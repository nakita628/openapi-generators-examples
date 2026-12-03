import { os } from '@orpc/server'
import * as v from 'valibot'
import { CompositeTokenSchema } from '../components'

export const getTokens = os
  .route({
    method: 'GET',
    path: '/tokens',
    tags: ['Payment Tokens'],
    summary: 'Retrieve a list of tokens',
    description: 'Retrieve a list of tokens.\n',
    successDescription: 'A list of tokens was retrieved successfully.',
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
  .output(v.array(CompositeTokenSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTokens = os
  .route({
    method: 'POST',
    path: '/tokens',
    tags: ['Payment Tokens'],
    summary: 'Create a payment token',
    description:
      '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to\ncreate a payment token because it minimizes\nPCI DSS compliance.  Once a payment token\nis created, it can only be used once.\n\nA payment token expires upon first use\nor within 30 minutes of the token creation\n(whichever comes first).\n',
    successStatus: 201,
    successDescription: 'Token was created.',
  })
  .input(CompositeTokenSchema)
  .output(CompositeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTokensToken = os
  .route({
    method: 'GET',
    path: '/tokens/{token}',
    tags: ['Payment Tokens'],
    summary: 'Retrieve a token',
    description: 'Retrieve a token with specified identifier string.\n',
    successDescription: 'Token was retrieved successfully.',
  })
  .input(v.object({ token: v.string() }))
  .output(CompositeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
