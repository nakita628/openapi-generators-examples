import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

export const postListLogAnomalies = os
  .route({
    method: 'POST',
    path: '/list-log-anomalies',
    description: ' Returns the list of log groups that contain log anomalies. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      InsightId: z
        .string()
        .regex(/^[\w-]*$/)
        .min(1)
        .max(100)
        .meta({ description: ' The ID of the insight containing the log groups. ' }),
    }),
  )
  .output(ListAnomalousLogGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
