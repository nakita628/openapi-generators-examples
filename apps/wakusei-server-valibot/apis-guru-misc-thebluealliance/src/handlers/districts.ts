import { os } from '@orpc/server'
import * as v from 'valibot'
import { DistrictListSchema } from '../components'

export const getDistrictsYear = os
  .route({
    method: 'GET',
    path: '/districts/{year}',
    tags: ['district'],
    description:
      'Gets a list of districts and their corresponding district key, for the given year.',
    successDescription: 'Successful response',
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
  .output(v.array(DistrictListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
