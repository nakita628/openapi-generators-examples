import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AccessTokenResponseSchemaSchema } from '../components'

const t = initTRPC.create()

export const verifyRouter = t.router({
  getVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String,
          type: Schema.Literals(['signup', 'invite', 'recovery', 'magiclink', 'email_change']),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(
            Schema.Literals([
              'signup',
              'recovery',
              'invite',
              'magiclink',
              'email_change',
              'sms',
              'phone_change',
            ]),
          ),
          token: Schema.optionalKey(Schema.String),
          token_hash: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({
              description: 'Applicable only if `type` is with regards to an email address.\n',
            }),
          ),
          phone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Applicable only if `type` is with regards to an phone number.\n',
            }),
          ),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
