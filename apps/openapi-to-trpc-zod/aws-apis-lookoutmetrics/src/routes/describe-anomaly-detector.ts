import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAnomalyDetectorResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectorRouter = t.router({
  postDescribeAnomalyDetector: t.procedure
    .input(
      z.object({
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The ARN of the detector to describe.' }),
      }),
    )
    .output(DescribeAnomalyDetectorResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
