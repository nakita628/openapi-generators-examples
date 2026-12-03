import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getAvailabilities = os
  .route({
    method: 'GET',
    path: '/availabilities',
    tags: ['feeds'],
    summary: 'Discover details of on-demand availability for programmes and their versions',
    description: 'Discover details of on-demand availability for programmes and their versions',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      sort: z.literal('scheduled_start').exactOptional(),
      sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
      availability: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('available')),
        )
        .exactOptional(),
      descendants_of: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8),
          ),
        )
        .exactOptional(),
      media_set: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(300),
        )
        .default(10)
        .exactOptional(),
      territory: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['uk', 'nonuk', 'world'])),
        )
        .exactOptional(),
      debug: z.stringbool().exactOptional(),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
