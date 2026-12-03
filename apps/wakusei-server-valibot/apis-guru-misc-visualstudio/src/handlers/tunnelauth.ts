import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTunnelauth = os
  .route({
    method: 'GET',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    v.object({
      id: v.optional(v.string()),
      cluster: v.optional(v.string()),
      name: v.optional(v.string()),
      port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pb: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTunnelauth = os
  .route({
    method: 'POST',
    path: '/tunnelauth',
    tags: ['Authentication'],
    successDescription: 'Success',
  })
  .input(
    v.object({
      op: v.optional(v.string()),
      id: v.optional(v.string()),
      cluster: v.optional(v.string()),
      name: v.optional(v.string()),
      port: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
