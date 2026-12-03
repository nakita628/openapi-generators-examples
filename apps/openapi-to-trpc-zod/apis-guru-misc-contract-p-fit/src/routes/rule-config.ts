import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DictionarySchema, RuleConfigModelGetSchema } from '../components'

const t = initTRPC.create()

export const ruleConfigRouter = t.router({
  getRuleConfig: t.procedure.output(z.array(RuleConfigModelGetSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntity: t.procedure.input(DictionarySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRuleConfigRuleEntityDocumentId: t.procedure
    .input(z.object({ document_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRuleConfigWhereToSearchDocumentId: t.procedure
    .input(z.object({ document_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRuleConfigScope: t.procedure
    .input(z.object({ scope: z.string() }))
    .output(RuleConfigModelGetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRuleConfigScope: t.procedure.input(z.object({ scope: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRuleConfigScope: t.procedure
    .input(z.object({ scope: z.string(), rule_config: z.object({}).exactOptional() }))
    .output(RuleConfigModelGetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
