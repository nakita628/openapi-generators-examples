import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListAlertsRouter = t.router({
  postListAlerts: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: "The ARN of the alert's detector." })
          .exactOptional(),
      }),
    )
    .output(ListAlertsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
