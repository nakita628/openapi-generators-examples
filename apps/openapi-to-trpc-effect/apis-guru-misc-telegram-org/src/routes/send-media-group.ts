import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MessageSchema } from '../components'

const t = initTRPC.create()

export const sendMediaGroupRouter = t.router({
  postSendMediaGroup: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: Schema.Array(MessageSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
