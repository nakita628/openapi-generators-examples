import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionUpdateCustomVerificationEmailTemplateRouter = t.router({
  getActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          FromEmailAddress: Schema.optionalKey(Schema.String),
          TemplateSubject: Schema.optionalKey(Schema.String),
          TemplateContent: Schema.optionalKey(Schema.String),
          SuccessRedirectionURL: Schema.optionalKey(Schema.String),
          FailureRedirectionURL: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('UpdateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionUpdateCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('UpdateCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
