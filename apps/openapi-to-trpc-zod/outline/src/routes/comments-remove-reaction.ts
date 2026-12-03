import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const commentsRemoveReactionRouter = t.router({
  postCommentsRemoveReaction: t.procedure
    .input(
      z.object({
        id: z.uuid().meta({ description: 'Unique identifier for the comment.' }),
        emoji: z
          .string()
          .meta({ description: 'The native emoji reaction to remove, for example `😄`.' }),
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
