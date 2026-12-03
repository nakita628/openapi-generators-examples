import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsInfoRouter = t.router({
  postAccessRequestsInfo: t.procedure
    .input(
      z.object({
        id: z
          .uuid()
          .meta({ description: 'Unique identifier for the access request.' })
          .exactOptional(),
        documentId: z
          .uuid()
          .meta({
            description:
              'Identifier for the document to find a pending request for the current user.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: AccessRequestSchema.exactOptional(),
        policies: z.array(PolicySchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
