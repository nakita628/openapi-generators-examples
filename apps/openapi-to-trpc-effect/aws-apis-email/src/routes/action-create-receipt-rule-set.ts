import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateReceiptRuleSetRouter = t.router({
  getActionCreateReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          Action: Schema.Literal('CreateReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
