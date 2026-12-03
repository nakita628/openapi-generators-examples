import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetQueryStatisticsResponseSchema } from '../components'

export const postGetQueryStatistics = os
  .route({
    method: 'POST',
    path: '/GetQueryStatistics',
    description: 'Retrieves statistics on the planning and execution of a query.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      QueryId: v.pipe(
        v.pipe(v.string(), v.codePoints(36)),
        v.description('The ID of the plan query operation.'),
      ),
    }),
  )
  .output(GetQueryStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
