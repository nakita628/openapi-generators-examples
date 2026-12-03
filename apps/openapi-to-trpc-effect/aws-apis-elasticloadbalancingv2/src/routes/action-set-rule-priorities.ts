import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RulePriorityPairSchema } from '../components'

const t = initTRPC.create()

export const ActionSetRulePrioritiesRouter = t.router({
  getActionSetRulePriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          RulePriorities: Schema.Array(RulePriorityPairSchema),
          Action: Schema.Literal('SetRulePriorities'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSetRulePriorities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('SetRulePriorities'),
          Version: Schema.Literal('2015-12-01'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
