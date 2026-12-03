import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
              jsonSchemaExamples: ['Invoice for taxi'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AttachmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
