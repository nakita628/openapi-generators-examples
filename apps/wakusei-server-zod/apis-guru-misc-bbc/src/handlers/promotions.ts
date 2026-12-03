import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getPromotions = os
  .route({
    method: 'GET',
    path: '/promotions',
    tags: ['feeds'],
    summary: 'Discover metadata for content promotions',
    description:
      'Details of short-term editorially curated "promotions", for instance those programmes featured on iPlayer today',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      mixin: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('related_links')),
        )
        .exactOptional(),
      context: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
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
      promoted_by: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      promoted_for: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      q: z.string().exactOptional(),
      status: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('current')),
        )
        .exactOptional(),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
