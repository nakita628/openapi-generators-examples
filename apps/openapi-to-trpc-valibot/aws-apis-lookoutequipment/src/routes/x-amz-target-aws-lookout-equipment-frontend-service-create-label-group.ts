import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLabelGroupRequestSchema, CreateLabelGroupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroup: t.procedure
    .input(CreateLabelGroupRequestSchema)
    .output(CreateLabelGroupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
