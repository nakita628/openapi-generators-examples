import { os } from '@orpc/server'
import * as v from 'valibot'
import { DescribeFlowResponseSchema } from '../components'

export const postDescribeFlow = os
  .route({
    method: 'POST',
    path: '/describe-flow',
    description: ' Provides a description of the specified flow. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      flowName: v.pipe(
        v.pipe(v.string(), v.regex(/[a-zA-Z0-9][\w!@#.-]+/), v.maxCodePoints(256)),
        v.description(
          ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
        ),
      ),
    }),
  )
  .output(DescribeFlowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
