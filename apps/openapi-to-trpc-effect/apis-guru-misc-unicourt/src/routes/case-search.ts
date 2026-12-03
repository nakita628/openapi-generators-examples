import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { CaseSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const caseSearchRouter = t.router({
  getCaseSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
          sort: Schema.Literals(['filedDate', 'relevancy'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('filedDate')))
            .annotate({ jsonSchemaExamples: ['filedDate'] }),
          order: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('desc')))
            .annotate({ jsonSchemaExamples: ['desc'] }),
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
    .output(Schema.toStandardSchemaV1(CaseSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseSearchCaseSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseSearchId: Schema.String.check(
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
    .output(Schema.toStandardSchemaV1(CaseSearchResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
