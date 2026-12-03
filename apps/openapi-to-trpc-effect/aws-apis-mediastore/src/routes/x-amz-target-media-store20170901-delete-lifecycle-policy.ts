import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteLifecyclePolicyInputSchema, DeleteLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteLifecyclePolicyInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteLifecyclePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
