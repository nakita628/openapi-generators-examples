import { os } from '@orpc/server'
import * as v from 'valibot'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

export const getAccidentStatsYear = os
  .route({
    method: 'GET',
    path: '/AccidentStats/{year}',
    tags: ['AccidentStats'],
    summary: 'Gets all accident details for accidents occuring in the specified year',
  })
  .input(
    v.object({
      year: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
