import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDatasetRequestSchema, DeleteDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDeleteDatasetRouter = t.router({
  postXAmzTargetRekognitionServiceDeleteDataset: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
