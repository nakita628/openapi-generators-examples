import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getGroups = os
  .route({
    method: 'GET',
    path: '/groups',
    tags: ['feeds'],
    summary: 'Find metadata for curated groups: seasons, collections, galleries or franchises',
    description:
      'Long-lived curated collections of programmes and more, including Collections, Seasons, Franchises and Galleries',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      sort: z.literal('pid').exactOptional(),
      sort_direction: z.literal('descending').exactOptional(),
      mixin: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['alternate_images', 'group_for', 'images', 'related_links'])),
        )
        .exactOptional(),
      for_descendants_of: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      for_programme: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      group: z
        .string()
        .regex(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/)
        .min(8)
        .exactOptional(),
      group_type: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.enum(['collection', 'franchise', 'gallery', 'season'])),
        )
        .exactOptional(),
      member: z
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
      q: z.string().exactOptional(),
      embargoed: z.enum(['include', 'exclude', 'only']).exactOptional(),
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
