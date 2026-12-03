import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutLifecyclePolicyInputSchema, PutLifecyclePolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutLifecyclePolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutLifecyclePolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutLifecyclePolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutLifecyclePolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
