import { os } from '@orpc/server'
import * as z from 'zod'
import { ListHoursOfOperationsResponseSchema } from '../components'

export const getHoursOfOperationsSummaryInstanceId = os
  .route({
    method: 'GET',
    path: '/hours-of-operations-summary/{InstanceId}',
    description:
      '<p>Provides information about the hours of operation for the specified Amazon Connect instance.</p> <p>For more information about hours of operation, see <a href="https://docs.aws.amazon.com/connect/latest/adminguide/set-hours-operation.html">Set the Hours of Operation for a Queue</a> in the <i>Amazon Connect Administrator Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      InstanceId: z.string().min(1).max(100),
      nextToken: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
    }),
  )
  .output(ListHoursOfOperationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
