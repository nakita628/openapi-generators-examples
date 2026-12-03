import { os } from '@orpc/server'
import * as v from 'valibot'
import { WeekSchema } from '../components'

export const getCalendar = os
  .route({
    method: 'GET',
    path: '/calendar',
    tags: ['games'],
    summary: 'Season calendar',
    description: 'Get calendar of weeks by season',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .output(v.array(WeekSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
