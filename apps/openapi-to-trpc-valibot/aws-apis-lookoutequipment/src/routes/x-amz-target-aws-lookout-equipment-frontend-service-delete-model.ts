import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteModelRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModel: t.procedure
    .input(DeleteModelRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
