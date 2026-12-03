import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const authorizeRouter = t.router({
  getAuthorize: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9]+$/)),
          scopes: Schema.String.check(Schema.isPattern(/[^ ]+( +[^ ]+)*/)),
          invite_token: Schema.optionalKey(Schema.String),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
