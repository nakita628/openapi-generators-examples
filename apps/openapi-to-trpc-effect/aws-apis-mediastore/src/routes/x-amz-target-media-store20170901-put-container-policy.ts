import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PutContainerPolicyInputSchema, PutContainerPolicyOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901PutContainerPolicyRouter = t.router({
  postXAmzTargetMediaStore20170901PutContainerPolicy: t.procedure
    .input(Schema.toStandardSchemaV1(PutContainerPolicyInputSchema))
    .output(Schema.toStandardSchemaV1(PutContainerPolicyOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
