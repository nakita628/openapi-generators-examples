import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const attachmentRouter = t.router({
  getAttachmentLawRevisionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ law_revision_id: Schema.String, src: Schema.optionalKey(Schema.String) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
