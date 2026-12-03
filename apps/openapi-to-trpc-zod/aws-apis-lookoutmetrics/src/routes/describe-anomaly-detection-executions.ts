import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeAnomalyDetectionExecutionsResponseSchema } from '../components'

const t = initTRPC.create()

export const DescribeAnomalyDetectionExecutionsRouter = t.router({
  postDescribeAnomalyDetectionExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        Timestamp: z
          .string()
          .regex(
            /^([12]\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\d|3[01])T([01]\d|2[0-3]):([0-5]\d):([0-5]\d)(Z|(\+|\-)(0\d|1[0-2]):([0-5]\d)(\[[[:alnum:]\/\_]+\])?)$/,
          )
          .max(60)
          .meta({ description: 'The timestamp of the anomaly detection job.' })
          .exactOptional(),
      }),
    )
    .output(DescribeAnomalyDetectionExecutionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
