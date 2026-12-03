import { initTRPC, TRPCError } from '@trpc/server'
import { ListManagedRuleSetsRequestSchema, ListManagedRuleSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListManagedRuleSetsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListManagedRuleSets: t.procedure
    .input(ListManagedRuleSetsRequestSchema)
    .output(ListManagedRuleSetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
