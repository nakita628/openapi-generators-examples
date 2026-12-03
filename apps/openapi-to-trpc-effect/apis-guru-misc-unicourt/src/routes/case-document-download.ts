import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { DocumentDownloadSchema, ExceptionSchema } from '../components'

const t = initTRPC.create()

export const caseDocumentDownloadRouter = t.router({
  getCaseDocumentDownloadCaseDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseDocumentId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
          isPreviewDocument: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([DocumentDownloadSchema, ExceptionSchema])))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
