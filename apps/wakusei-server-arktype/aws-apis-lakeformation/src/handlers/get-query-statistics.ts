import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetQueryStatisticsResponseSchema } from '../components'

export const postGetQueryStatistics = os
  .route({
    method: 'POST',
    path: '/GetQueryStatistics',
    description: 'Retrieves statistics on the planning and execution of a query.',
    successDescription: 'Success',
  })
  .input(
    type({
      QueryId: type('string')
        .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
        .describe('The ID of the plan query operation.'),
    }),
  )
  .output(GetQueryStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
