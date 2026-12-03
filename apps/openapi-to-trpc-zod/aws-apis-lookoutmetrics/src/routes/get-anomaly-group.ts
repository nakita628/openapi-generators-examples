import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetAnomalyGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const GetAnomalyGroupRouter = t.router({
  postGetAnomalyGroup: t.procedure
    .input(
      z.object({
        AnomalyGroupId: z
          .string()
          .regex(/[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}/)
          .max(63)
          .meta({ description: 'The ID of the anomaly group.' }),
        AnomalyDetectorArn: z
          .string()
          .regex(/arn:([a-z\d-]+):.*:.*:.*:.+/)
          .max(256)
          .meta({ description: 'The Amazon Resource Name (ARN) of the anomaly detector.' }),
      }),
    )
    .output(GetAnomalyGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
