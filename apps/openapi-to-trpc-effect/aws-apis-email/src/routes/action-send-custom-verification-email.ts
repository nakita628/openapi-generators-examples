import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSendCustomVerificationEmailRouter = t.router({
  getActionSendCustomVerificationEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          EmailAddress: Schema.String,
          TemplateName: Schema.String,
          ConfigurationSetName: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('SendCustomVerificationEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSendCustomVerificationEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SendCustomVerificationEmail'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
