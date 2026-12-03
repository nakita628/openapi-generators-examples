import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  JobStateSchema,
  ListCodeReviewsResponseSchema,
  NameSchema,
  ProviderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const codereviewsTypeRouter = t.router({
  getCodereviewsType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProviderTypes: Schema.optionalKey(
            Schema.Array(ProviderTypeSchema).check(Schema.isMinLength(1), Schema.isMaxLength(3)),
          ),
          States: Schema.optionalKey(
            Schema.Array(JobStateSchema).check(Schema.isMinLength(1), Schema.isMaxLength(3)),
          ),
          RepositoryNames: Schema.optionalKey(
            Schema.Array(NameSchema).check(Schema.isMinLength(1), Schema.isMaxLength(100)),
          ),
          Type: Schema.Literals(['PullRequest', 'RepositoryAnalysis']),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListCodeReviewsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
