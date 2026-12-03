import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCloneReceiptRuleSetRouter = t.router({
  getActionCloneReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          OriginalRuleSetName: Schema.String,
          Action: Schema.Literal('CloneReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCloneReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CloneReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
