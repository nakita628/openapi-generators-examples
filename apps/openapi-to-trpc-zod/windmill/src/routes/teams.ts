import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const teamsRouter = t.router({
  postTeamsActivities: t.procedure
    .input(
      z.object({
        conversation_id: z
          .string()
          .meta({ description: 'The ID of the Teams conversation/activity' }),
        success: z
          .boolean()
          .default(true)
          .meta({ description: 'Used for styling the card conditionally' })
          .exactOptional(),
        text: z.string().meta({ description: 'The message text to be sent in the Teams card' }),
        card_block: z
          .object({})
          .meta({ description: 'The card block to be sent in the Teams card' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
