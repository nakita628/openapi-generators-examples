import { initTRPC, TRPCError } from '@trpc/server'
import {
  ListSqlInjectionMatchSetsRequestSchema,
  ListSqlInjectionMatchSetsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSetsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListSqlInjectionMatchSets: t.procedure
    .input(ListSqlInjectionMatchSetsRequestSchema)
    .output(ListSqlInjectionMatchSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
