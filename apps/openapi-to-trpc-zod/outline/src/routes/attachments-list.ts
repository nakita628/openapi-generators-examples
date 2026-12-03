import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AttachmentSchema, PaginationSchema, PolicySchema, SortingSchema } from '../components'

const t = initTRPC.create()

export const attachmentsListRouter = t.router({
  postAttachmentsList: t.procedure
    .input(
      z.intersection(
        z.intersection(PaginationSchema, SortingSchema),
        z.object({
          documentId: z
            .uuid()
            .meta({ description: 'Filter to attachments associated with this document.' })
            .exactOptional(),
          userId: z
            .uuid()
            .meta({ description: 'Filter to attachments uploaded by this user.' })
            .exactOptional(),
        }),
      ),
    )
    .output(
      z.object({
        data: z.array(AttachmentSchema).exactOptional(),
        pagination: PaginationSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
