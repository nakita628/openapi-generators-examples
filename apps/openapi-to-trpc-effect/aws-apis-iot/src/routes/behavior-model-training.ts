import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetBehaviorModelTrainingSummariesResponseSchema } from '../components'

const t = initTRPC.create()

export const behaviorModelTrainingRouter = t.router({
  getBehaviorModelTrainingSummaries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          securityProfileName: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/[a-zA-Z0-9:_-]+/),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ),
          ),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBehaviorModelTrainingSummariesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
