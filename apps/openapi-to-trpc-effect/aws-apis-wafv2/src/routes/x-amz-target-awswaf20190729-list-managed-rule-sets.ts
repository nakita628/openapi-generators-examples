import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListManagedRuleSetsRequestSchema, ListManagedRuleSetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729ListManagedRuleSetsRouter = t.router({
  postXAmzTargetAWSWAF20190729ListManagedRuleSets: t.procedure
    .input(Schema.toStandardSchemaV1(ListManagedRuleSetsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListManagedRuleSetsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
