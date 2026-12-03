import { os } from '@orpc/server'
import * as z from 'zod'
import { DescribeFlowResponseSchema } from '../components'

export const postDescribeFlow = os
  .route({
    method: 'POST',
    path: '/describe-flow',
    description: ' Provides a description of the specified flow. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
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
  .output(DescribeFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
