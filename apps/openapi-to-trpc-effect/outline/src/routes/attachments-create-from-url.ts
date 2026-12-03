import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateFromUrlRouter = t.router({
  postAttachmentsCreateFromUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The remote URL to fetch the file from.',
          }),
          documentId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Identifier for the associated document, if any.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'An optional client-generated identifier for the attachment.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(AttachmentSchema) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
