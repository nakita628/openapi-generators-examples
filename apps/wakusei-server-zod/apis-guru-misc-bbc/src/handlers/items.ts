import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getItems = os
  .route({
    method: 'GET',
    path: '/items',
    tags: ['feeds'],
    summary: 'Look inside programmes to find segments: chapters, tracks and more',
    description: 'Look inside programmes to find segments: chapters, tracks and more',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      sort: z.literal('pid').exactOptional(),
      sort_direction: z.literal('descending').exactOptional(),
      mixin: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['contributions', 'images', 'offset', 'play_event'])),
        )
        .exactOptional(),
      authority: z.string().exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      id_type: z.string().exactOptional(),
      item_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['chapter', 'highlight', 'music', 'speech', 'other'])),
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
      partner_id: z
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
      partner_pid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
              .min(8)
              .default('s0000001'),
          ),
        )
        .exactOptional(),
      people: z.string().exactOptional(),
      pid: z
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
      programme: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      q: z.string().exactOptional(),
      segment_event: z.string().exactOptional(),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
