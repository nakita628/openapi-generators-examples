import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaseUpdateRequestSchema, CaseUpdateSchema } from '../components'

const t = initTRPC.create()

export const caseUpdateRouter = t.router({
  putCaseUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(CaseUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(CaseUpdateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseUpdateCaseId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseUpdateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
