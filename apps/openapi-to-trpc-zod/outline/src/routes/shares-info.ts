import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PolicySchema, ShareSchema } from '../components'

const t = initTRPC.create()

export const sharesInfoRouter = t.router({
  postSharesInfo: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the share. Either the UUID or the share slug is acceptable.',
          })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({
            description:
              'Unique identifier for a document. One of id or documentId must be provided.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: ShareSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
