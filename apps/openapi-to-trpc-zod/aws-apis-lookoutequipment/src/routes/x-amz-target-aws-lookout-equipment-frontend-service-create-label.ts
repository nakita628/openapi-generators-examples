import { initTRPC, TRPCError } from '@trpc/server'
import { CreateLabelRequestSchema, CreateLabelResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabel: t.procedure
    .input(CreateLabelRequestSchema)
    .output(CreateLabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
