import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DocumentIdSchema, UpdateResponseSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  postTableUpdateId: t.procedure
    .input(
      z.object({
        table: z.string(),
        id: DocumentIdSchema,
        doc: z
          .any()
          .meta({
            description: 'Object containing the new document data to replace the existing one.',
          }),
      }),
    )
    .output(UpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
