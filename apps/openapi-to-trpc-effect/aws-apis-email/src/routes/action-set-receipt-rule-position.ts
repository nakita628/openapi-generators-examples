import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionSetReceiptRulePositionRouter = t.router({
  getActionSetReceiptRulePosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          RuleName: Schema.String,
          After: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('SetReceiptRulePosition'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetReceiptRulePosition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetReceiptRulePosition'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
