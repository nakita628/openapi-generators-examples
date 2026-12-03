import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetIdentityMailFromDomainRouter = t.router({
  getActionSetIdentityMailFromDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Identity: Schema.String,
          MailFromDomain: Schema.optionalKey(Schema.String),
          BehaviorOnMXFailure: Schema.optionalKey(
            Schema.Literals(['UseDefaultValue', 'RejectMessage']),
          ),
          Action: Schema.Literal('SetIdentityMailFromDomain'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetIdentityMailFromDomain: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetIdentityMailFromDomain'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
