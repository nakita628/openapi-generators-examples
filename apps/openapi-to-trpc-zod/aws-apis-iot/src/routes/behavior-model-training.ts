import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const behaviorModelTrainingRouter = t.router({
  getBehaviorModelTrainingSummaries: t.procedure
    .input(
      z.object({
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        maxResults: z.int().min(1).max(10).exactOptional(),
        nextToken: z.string().exactOptional(),
      }),
    )
    .output(GetBehaviorModelTrainingSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
