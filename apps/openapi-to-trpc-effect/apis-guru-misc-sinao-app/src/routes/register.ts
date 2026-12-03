import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const registerRouter = t.router({
  postRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          password: Schema.String,
          cgu: Schema.Boolean,
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
