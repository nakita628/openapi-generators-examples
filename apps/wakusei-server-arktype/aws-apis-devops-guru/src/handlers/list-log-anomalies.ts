import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAnomalousLogGroupsResponseSchema } from '../components'

export const postListLogAnomalies = os
  .route({
    method: 'POST',
    path: '/list-log-anomalies',
    description: ' Returns the list of log groups that contain log anomalies. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      InsightId: type('string')
        .and(/^[\w-]*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(' The ID of the insight containing the log groups. '),
    }),
  )
  .output(ListAnomalousLogGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
