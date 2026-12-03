import { initTRPC, TRPCError } from '@trpc/server'
import { ListRulesRequestSchema, ListRulesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListRulesRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListRules: t.procedure
    .input(ListRulesRequestSchema)
    .output(ListRulesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
