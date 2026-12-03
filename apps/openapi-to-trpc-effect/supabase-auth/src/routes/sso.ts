import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GoTrueSecuritySchema } from '../components'

const t = initTRPC.create()

export const ssoRouter = t.router({
  postSso: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domain: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ).annotate({ description: 'Email address domain used to identify the SSO provider.' }),
          ),
          provider_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['40451fc2-4997-429c-bf7f-cc6f33c788e6'],
            }),
          ),
          redirect_to: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          skip_http_redirect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
            }),
          ),
          code_challenge: Schema.optionalKey(Schema.String),
          code_challenge_method: Schema.optionalKey(Schema.Literals(['plain', 's256'])),
          gotrue_meta_security: Schema.optionalKey(GoTrueSecuritySchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
