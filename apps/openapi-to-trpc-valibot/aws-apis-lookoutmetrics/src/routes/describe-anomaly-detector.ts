import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectorRouter = t.router({
  postDescribeAnomalyDetector: t.procedure
    .input(
      v.object({
        AnomalyDetectorArn: v.pipe(
          v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):.*:.*:.*:.+/), v.maxCodePoints(256)),
          v.description('The ARN of the detector to describe.'),
        ),
      }),
    )
    .output(DescribeAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
