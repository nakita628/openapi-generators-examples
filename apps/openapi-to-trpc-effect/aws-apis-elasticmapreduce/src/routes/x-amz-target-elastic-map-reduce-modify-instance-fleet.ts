import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ModifyInstanceFleetInputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceModifyInstanceFleetRouter = t.router({
  postXAmzTargetElasticMapReduceModifyInstanceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(ModifyInstanceFleetInputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
