import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const whispersRouter = t.router({
  postWhispers: t.procedure
    .input(
      v.object({
        from_user_id: v.string(),
        to_user_id: v.string(),
        message: v.pipe(
          v.string(),
          v.description(
            "The whisper message to send. The message must not be empty.  \n  \nThe maximum message lengths are:  \n  \n* 500 characters if the user you're sending the message to hasn't whispered you before.\n* 10,000 characters if the user you're sending the message to has whispered you before.\n  \nMessages that exceed the maximum length are truncated.",
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
