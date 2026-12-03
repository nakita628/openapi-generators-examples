import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const documentsInfoRouter = t.router({
  postDocumentsInfo: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          })
          .exactOptional(),
        shareId: z
          .uuid()
          .meta({
            description:
              'Unique identifier for a document share, a shareId may be used in place of a document UUID',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: DocumentSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
