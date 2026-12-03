import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { UserDetailsSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          onlyId: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
