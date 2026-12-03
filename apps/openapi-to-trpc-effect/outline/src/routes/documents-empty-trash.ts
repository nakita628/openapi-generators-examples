import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const documentsEmptyTrashRouter = t.router({
  postDocumentsEmptyTrash: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
