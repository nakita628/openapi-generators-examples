import { os } from '@orpc/server'
import * as z from 'zod'
import { GetQueryStatisticsResponseSchema } from '../components'

export const postGetQueryStatistics = os
  .route({
    method: 'POST',
    path: '/GetQueryStatistics',
    description: 'Retrieves statistics on the planning and execution of a query.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      QueryId: z.string().length(36).meta({ description: 'The ID of the plan query operation.' }),
    }),
  )
  .output(GetQueryStatisticsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
