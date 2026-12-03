import { os } from '@orpc/server'
import * as z from 'zod'

export const getContacts = os
  .route({ method: 'GET', path: '/contacts', tags: ['contacts'], successDescription: 'OK (CSV)' })
  .input(
    z.object({
      action: z.literal('read'),
      json: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .output(z.string().meta({ examples: ['"1";"Tommy Tester";"0049179876543210"'] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContacts = os
  .route({ method: 'POST', path: '/contacts', tags: ['contacts'] })
  .input(
    z.object({
      action: z.enum(['del', 'write']),
      json: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .exactOptional(),
      id: z.string().exactOptional(),
      nick: z.string().exactOptional(),
      empfaenger: z.string().exactOptional(),
      email: z.string().exactOptional(),
    }),
  )
  .output(z.string().meta({ examples: [152] }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
