import { os } from '@orpc/server'
import * as z from 'zod'
import { TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema } from '../components'

export const getAccidentStatsYear = os
  .route({
    method: 'GET',
    path: '/AccidentStats/{year}',
    tags: ['AccidentStats'],
    summary: 'Gets all accident details for accidents occuring in the specified year',
  })
  .input(
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(TflApiPresentationEntitiesAccidentStatsAccidentDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
