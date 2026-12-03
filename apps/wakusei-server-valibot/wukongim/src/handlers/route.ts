import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      intranet: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
    v.object({
      intranet: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', enum: [0, 1] }),
              v.transform((input) => Number(input)),
              v.union([v.literal(0), v.literal(1)]),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(v.array(BatchIMAddressResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
