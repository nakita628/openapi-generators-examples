import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CaseDocumentOrderCallbackListResponseSchema,
  CaseDocumentOrderCallbackSchema,
  CaseDocumentOrderRequestSchema,
} from '../components'

const t = initTRPC.create()

export const caseDocumentOrderRouter = t.router({
  putCaseDocumentOrder: t.procedure
    .input(Schema.toStandardSchemaV1(CaseDocumentOrderRequestSchema))
    .output(Schema.toStandardSchemaV1(CaseDocumentOrderCallbackSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              Schema.makeFilter((input) => [...input].length === 25, {
                expected: 'a string of 25 characters',
              }),
            ),
          ),
          status: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'COMPLETE', 'FAILURE'])),
          pageNumber: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseDocumentOrderCallbackListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseDocumentOrderCallbacksCaseDocumentOrderCallbackId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseDocumentOrderCallbackId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CaseDocumentOrderCallbackSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
