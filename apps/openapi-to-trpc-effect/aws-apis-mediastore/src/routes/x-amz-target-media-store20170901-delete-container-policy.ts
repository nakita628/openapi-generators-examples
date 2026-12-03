import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteContainerPolicyInputSchema, DeleteContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DeleteContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901DeleteContainerPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteContainerPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteContainerPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
