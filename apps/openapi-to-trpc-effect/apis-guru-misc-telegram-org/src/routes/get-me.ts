import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const getMeRouter = t.router({
  postGetMe: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ok: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          result: UserSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
