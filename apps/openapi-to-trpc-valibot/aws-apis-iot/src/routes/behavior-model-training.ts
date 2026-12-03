import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const behaviorModelTrainingRouter = t.router({
  getBehaviorModelTrainingSummaries: t.procedure
    .input(
      v.partial(
        v.object({
          securityProfileName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          nextToken: v.string(),
        }),
      ),
    )
    .output(GetBehaviorModelTrainingSummariesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
