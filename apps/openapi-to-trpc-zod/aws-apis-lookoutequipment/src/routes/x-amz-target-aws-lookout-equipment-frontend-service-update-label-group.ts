import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateLabelGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroup: t.procedure
    .input(UpdateLabelGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
