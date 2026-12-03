import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ReceivedDocumentCreateSchema, ReceivedDocumentSchema } from '../components'

const t = initTRPC.create()

export const receivedDocumentsRouter = t.router({
  postReceivedDocuments: t.procedure
    .input(Schema.toStandardSchemaV1(ReceivedDocumentCreateSchema))
    .output(Schema.toStandardSchemaV1(ReceivedDocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getReceivedDocumentsGuidFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guid: Schema.String.check(Schema.isUUID()),
          syntax: Schema.Literals(['json', 'original']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          format: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReceivedDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
