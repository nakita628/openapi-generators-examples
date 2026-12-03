import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NormJudgeSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const normJudgeSearchRouter = t.router({
  getNormJudgeSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormJudgeSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNormJudgeSearchNormJudgeSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          normJudgeSearchId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          pageNumber: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ).annotate({ jsonSchemaExamples: [1] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NormJudgeSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
