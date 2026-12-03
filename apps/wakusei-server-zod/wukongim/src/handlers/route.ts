import { os } from '@orpc/server'
import * as z from 'zod'
import { BatchIMAddressResponseSchema, IMAddressResponseSchema } from '../components'

export const getRoute = os
  .route({
    method: 'GET',
    path: '/route',
    tags: ['Route'],
    summary: 'Get User IM Address',
    description: 'Get the IM connection address for users',
    successDescription: 'IM connection addresses',
  })
  .input(
    z.object({
      intranet: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(IMAddressResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRouteBatch = os
  .route({
    method: 'POST',
    path: '/route/batch',
    tags: ['Route'],
    summary: 'Batch Get User IM Addresses',
    description: 'Get IM connection addresses for multiple users',
    successDescription: 'Batch IM connection addresses',
  })
  .input(
    z.object({
      intranet: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.array(BatchIMAddressResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
