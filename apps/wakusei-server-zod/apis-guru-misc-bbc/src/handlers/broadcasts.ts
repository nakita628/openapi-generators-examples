import { os } from '@orpc/server'
import * as z from 'zod'
import { NitroSchema } from '../components'

export const getBroadcasts = os
  .route({
    method: 'GET',
    path: '/broadcasts',
    tags: ['feeds'],
    summary: 'Build schedules and find metadata for TV and radio broadcasts',
    description:
      'Fetch metadata about linear Broadcasts and Services, allowing the generation of Television and Radio schedules and other datasets for broadcast items. Use /schedules instead of this feed as it is more efficient. Broadcasts will be deprecated in the future.',
    successDescription: 'Nitro response',
  })
  .input(
    z.object({
      sort: z.literal('start_date').exactOptional(),
      sort_direction: z.enum(['ascending', 'descending']).exactOptional(),
      mixin: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.literal('titles')),
        )
        .exactOptional(),
      authority: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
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
      end_from: z.iso.datetime({ offset: true }).exactOptional(),
      end_to: z.iso.datetime({ offset: true }).exactOptional(),
      format: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      genre: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      id: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      item: z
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
      q: z.string().exactOptional(),
      schedule_day: z.iso.date().exactOptional(),
      schedule_day_from: z.iso.date().exactOptional(),
      schedule_day_to: z.iso.date().exactOptional(),
      service_master_brand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      sid: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      start_from: z.iso.datetime({ offset: true }).exactOptional(),
      start_to: z.iso.datetime({ offset: true }).exactOptional(),
      version: z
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
    }),
  )
  .output(NitroSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
