import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(CompositeTokenSchema))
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
  .input(z.object({ token: z.string() }))
  .output(CompositeTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
