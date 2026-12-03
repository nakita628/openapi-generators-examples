import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

export const postListLogAnomalies = os
  .route({
    method: 'POST',
    path: '/list-log-anomalies',
    description: ' Returns the list of log groups that contain log anomalies. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      InsightId: v.pipe(
        v.pipe(v.string(), v.regex(/^[\w-]*$/), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description(' The ID of the insight containing the log groups. '),
      ),
    }),
  )
  .output(ListAnomalousLogGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
