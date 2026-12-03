import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFlowExecutionRecordsResponseSchema } from '../components'

export const postDescribeFlowExecutionRecords = os
  .route({
    method: 'POST',
    path: '/describe-flow-execution-records',
    description: ' Fetches the execution history of the flow. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      flowName: z
        .string()
        .regex(/[a-zA-Z0-9][\w!@#.-]+/)
        .max(256)
        .meta({
          description:
            ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        }),
    }),
  )
  .output(DescribeFlowExecutionRecordsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
