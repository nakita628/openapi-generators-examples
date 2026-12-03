import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

export const postDescribeFlowExecutionRecords = os
  .route({
    method: 'POST',
    path: '/describe-flow-execution-records',
    description: ' Fetches the execution history of the flow. ',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
    }),
  )
  .output(DescribeFlowExecutionRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
