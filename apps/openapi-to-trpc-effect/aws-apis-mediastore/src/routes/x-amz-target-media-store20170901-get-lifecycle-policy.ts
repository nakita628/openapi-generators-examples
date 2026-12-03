import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetLifecyclePolicyInputSchema, GetLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetLifecyclePolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetLifecyclePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
