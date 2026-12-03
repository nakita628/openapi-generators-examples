import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            ),
            v.metadata({ examples: ['Invoice for taxi'] }),
          ),
        ),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
