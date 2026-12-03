import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const documentsRemoveGroupRouter = t.router({
  postDocumentsRemoveGroup: t.procedure
    .input(
      z.object({
        id: z
          .string()
          .meta({
            description:
              'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
          }),
        groupId: z.uuid(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
