import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const whispersRouter = t.router({
  postWhispers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from_user_id: Schema.String,
          to_user_id: Schema.String,
          message: Schema.String.annotate({
            description:
              "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
