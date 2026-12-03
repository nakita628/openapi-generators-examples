import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SetTerminationProtectionInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceSetTerminationProtectionRouter = t.router({
  postXAmzTargetElasticMapReduceSetTerminationProtection: t.procedure
    .input(Schema.toStandardSchemaV1(SetTerminationProtectionInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
