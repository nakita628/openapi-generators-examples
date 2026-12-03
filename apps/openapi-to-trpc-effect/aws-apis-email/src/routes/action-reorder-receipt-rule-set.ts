import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReceiptRuleNameSchema } from '../components'

const t = initTRPC.create()

export const ActionReorderReceiptRuleSetRouter = t.router({
  getActionReorderReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RuleSetName: Schema.String,
          RuleNames: Schema.Array(ReceiptRuleNameSchema),
          Action: Schema.Literal('ReorderReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionReorderReceiptRuleSet: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ReorderReceiptRuleSet'),
          Version: Schema.Literal('2010-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
