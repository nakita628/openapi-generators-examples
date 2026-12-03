import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsRemoveGroupRouter = t.router({
  postCollectionsRemoveGroup: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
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
