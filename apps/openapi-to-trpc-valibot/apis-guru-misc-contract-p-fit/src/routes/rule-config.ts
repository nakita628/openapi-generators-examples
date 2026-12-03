import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DictionarySchema, RuleConfigModelGetSchema } from '../components'

const t = initTRPC.create()

export const ruleConfigRouter = t.router({
  getRuleConfig: t.procedure.output(v.array(RuleConfigModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntity: t.procedure.input(DictionarySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntityDocumentId: t.procedure
    .input(v.object({ document_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigWhereToSearchDocumentId: t.procedure
    .input(v.object({ document_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRuleConfigScope: t.procedure
    .input(v.object({ scope: v.string() }))
    .output(RuleConfigModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRuleConfigScope: t.procedure.input(v.object({ scope: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRuleConfigScope: t.procedure
    .input(v.object({ scope: v.string(), rule_config: v.optional(v.object({})) }))
    .output(RuleConfigModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
