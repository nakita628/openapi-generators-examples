import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AccessRequestSchema, PolicySchema } from '../components'

const t = initTRPC.create()

export const accessRequestsCreateRouter = t.router({
  postAccessRequestsCreate: t.procedure
    .input(
      z.object({
        documentId: z
          .uuid()
          .meta({ description: 'Identifier for the document to request access to.' }),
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
