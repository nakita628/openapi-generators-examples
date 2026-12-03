import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListMetricSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListMetricSetsRouter = t.router({
  postListMetricSets: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({
            description: 'The ARN of the anomaly detector containing the metrics sets to list.',
          })
          .exactOptional(),
      }),
    )
    .output(ListMetricSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
