import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(z.array(DistrictListSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
