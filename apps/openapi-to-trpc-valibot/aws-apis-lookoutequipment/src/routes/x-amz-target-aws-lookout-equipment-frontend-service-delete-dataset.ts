import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteDatasetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset: t.procedure
    .input(DeleteDatasetRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
