import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UserSchema } from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          civility: Schema.optionalKey(Schema.String),
          firstname: Schema.optionalKey(Schema.String),
          lastname: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ),
          image: Schema.optionalKey(Schema.instanceOf(File)),
          metadata: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
