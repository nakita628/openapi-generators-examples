import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const teamsRouter = t.router({
  postTeamsActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          conversation_id: Schema.String.annotate({
            description: 'The ID of the Teams conversation/activity',
          }),
          success: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description: 'Used for styling the card conditionally',
          }),
          text: Schema.String.annotate({
            description: 'The message text to be sent in the Teams card',
          }),
          card_block: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The card block to be sent in the Teams card',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
