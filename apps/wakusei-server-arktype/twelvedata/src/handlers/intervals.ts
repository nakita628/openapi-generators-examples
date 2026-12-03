import { os } from '@orpc/server'
import { GetIntervals200ResponseSchema } from '../components'

export const getIntervals = os
  .route({
    method: 'GET',
    path: '/intervals',
    tags: ['reference_data'],
    summary: 'Intervals List',
    description:
      'The intervals endpoint provides a list of supported time intervals that can be used for querying financial data.',
  })
  .output(GetIntervals200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
