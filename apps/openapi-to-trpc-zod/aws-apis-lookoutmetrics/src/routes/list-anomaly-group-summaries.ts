import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAnomalyGroupSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupSummariesRouter = t.router({
  postListAnomalyGroupSummaries: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        SensitivityThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({ description: 'The minimum severity score for inclusion in the output.' }),
      }),
    )
    .output(ListAnomalyGroupSummariesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
