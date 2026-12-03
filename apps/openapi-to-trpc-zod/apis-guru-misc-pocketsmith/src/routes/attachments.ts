import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsRouter = t.router({
  getAttachmentsId: t.procedure
    .input(z.object({ id: z.int() }))
    .output(AttachmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttachmentsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        title: z
          .string()
          .meta({
            description:
              'The new title of the attachment. If the title is blank or not provided, the server will derive a title from the file name.',
            examples: ['Invoice for taxi'],
          })
          .exactOptional(),
      }),
    )
    .output(AttachmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttachmentsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
