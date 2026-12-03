import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ManagedRuleSchema } from '../components'

const t = initTRPC.create()

export const ActionPutManagedInsightRulesRouter = t.router({
  getActionPutManagedInsightRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ManagedRules: Schema.Array(ManagedRuleSchema),
          Action: Schema.Literal('PutManagedInsightRules'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutManagedInsightRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('PutManagedInsightRules'),
          Version: Schema.Literal('2010-08-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
