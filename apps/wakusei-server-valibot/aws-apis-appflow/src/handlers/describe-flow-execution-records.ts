import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

export const postDescribeFlowExecutionRecords = os
  .route({
    method: 'POST',
    path: '/describe-flow-execution-records',
    description: ' Fetches the execution history of the flow. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      flowName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
    }),
  )
  .output(DescribeFlowExecutionRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
