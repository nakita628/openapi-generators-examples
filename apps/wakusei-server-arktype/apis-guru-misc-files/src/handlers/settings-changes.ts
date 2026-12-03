import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(SettingsChangeEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
