import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaseCountAnalyticsByCaseTypeGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const caseCountAnalyticsByCaseTypeGroupRouter = t.router({
  getCaseCountAnalyticsByCaseTypeGroup: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseCountAnalyticsByCaseTypeGroupResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
