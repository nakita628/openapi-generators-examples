import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema } from '../components'

const t = initTRPC.create()

export const attachmentsCreateFromUrlRouter = t.router({
  postAttachmentsCreateFromUrl: t.procedure
    .input(
      z.object({
        url: z.url().meta({ description: 'The remote URL to fetch the file from.' }),
        documentId: z
          .uuid()
          .meta({ description: 'Identifier for the associated document, if any.' })
          .exactOptional(),
        id: z
          .uuid()
          .meta({ description: 'An optional client-generated identifier for the attachment.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: AttachmentSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
