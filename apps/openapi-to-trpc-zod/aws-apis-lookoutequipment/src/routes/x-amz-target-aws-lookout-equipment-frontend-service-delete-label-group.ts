import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteLabelGroupRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroup: t.procedure
    .input(DeleteLabelGroupRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
