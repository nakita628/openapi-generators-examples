import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateCustomVerificationEmailTemplateRouter = t.router({
  getActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          FromEmailAddress: Schema.String,
          TemplateSubject: Schema.String,
          TemplateContent: Schema.String,
          SuccessRedirectionURL: Schema.String,
          FailureRedirectionURL: Schema.String,
          Action: Schema.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
