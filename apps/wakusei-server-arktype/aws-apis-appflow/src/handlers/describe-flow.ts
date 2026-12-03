import { os } from '@orpc/server'
import { type } from 'arktype'
import { DescribeFlowResponseSchema } from '../components'

export const postDescribeFlow = os
  .route({
    method: 'POST',
    path: '/describe-flow',
    description: ' Provides a description of the specified flow. ',
    successDescription: 'Success',
  })
  .input(
    type({
      flowName: type('string')
        .and(/[a-zA-Z0-9][\w!@#.-]+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
    }),
  )
  .output(DescribeFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
