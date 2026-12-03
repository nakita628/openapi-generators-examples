import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const collectionsRemoveUserRouter = t.router({
  postCollectionsRemoveUser: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Identifier for the collection' }),
        userId: z
          .uuid()
          .meta({ description: 'Identifier for the user to remove from the collection' }),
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
