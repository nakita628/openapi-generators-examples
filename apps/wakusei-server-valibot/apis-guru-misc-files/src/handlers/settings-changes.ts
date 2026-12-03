import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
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
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(SettingsChangeEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
