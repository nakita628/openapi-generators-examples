import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatasetRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDatasetRouter = t.router({
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteDataset: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatasetRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
