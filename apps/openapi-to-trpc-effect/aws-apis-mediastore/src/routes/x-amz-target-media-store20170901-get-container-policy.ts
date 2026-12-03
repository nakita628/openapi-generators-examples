import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContainerPolicyInputSchema, GetContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901GetContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901GetContainerPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(GetContainerPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
