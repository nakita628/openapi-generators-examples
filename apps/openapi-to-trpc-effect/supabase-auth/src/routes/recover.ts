import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const recoverRouter = t.router({
  postRecover: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ),
          code_challenge: Schema.optionalKey(Schema.String),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
