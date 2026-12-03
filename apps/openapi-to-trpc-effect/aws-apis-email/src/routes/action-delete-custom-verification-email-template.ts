import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteCustomVerificationEmailTemplateRouter = t.router({
  getActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          TemplateName: Schema.String,
          Action: Schema.Literal('DeleteCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteCustomVerificationEmailTemplate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteCustomVerificationEmailTemplate'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
