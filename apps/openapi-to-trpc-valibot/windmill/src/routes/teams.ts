import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const teamsRouter = t.router({
  postTeamsActivities: t.procedure
    .input(
      v.object({
        conversation_id: v.pipe(
          v.string(),
          v.description('The ID of the Teams conversation/activity'),
        ),
        success: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Used for styling the card conditionally'),
        ),
        text: v.pipe(v.string(), v.description('The message text to be sent in the Teams card')),
        card_block: v.optional(
          v.pipe(v.object({}), v.description('The card block to be sent in the Teams card')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
