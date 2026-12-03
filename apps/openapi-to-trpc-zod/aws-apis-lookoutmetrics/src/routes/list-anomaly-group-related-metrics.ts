import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAnomalyGroupRelatedMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAnomalyGroupRelatedMetricsRouter = t.router({
  postListAnomalyGroupRelatedMetrics: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        RelationshipTypeFilter: z
          .enum(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'])
          .meta({
            description:
              'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
          })
          .exactOptional(),
      }),
    )
    .output(ListAnomalyGroupRelatedMetricsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
