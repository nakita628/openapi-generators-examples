import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CaseTrackRequestSchema, CaseTrackSchema, SuccessSchema } from '../components'

const t = initTRPC.create()

export const caseTrackRouter = t.router({
  putCaseTrack: t.procedure
    .input(Schema.toStandardSchemaV1(CaseTrackRequestSchema))
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseTrackCaseId: t.procedure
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
    .output(Schema.toStandardSchemaV1(CaseTrackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCaseTrackCaseId: t.procedure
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
    .output(Schema.toStandardSchemaV1(SuccessSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
