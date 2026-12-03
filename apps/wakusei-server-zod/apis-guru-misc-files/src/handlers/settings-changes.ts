import { os } from '@orpc/server'
import * as z from 'zod'
import { SettingsChangeEntitySchema } from '../components'

export const getSettingsChanges = os
  .route({
    method: 'GET',
    path: '/settings_changes',
    tags: ['settings_changes'],
    summary: 'List Settings Changes',
    description: 'List Settings Changes',
    successDescription: 'A list of SettingsChanges objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(SettingsChangeEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
