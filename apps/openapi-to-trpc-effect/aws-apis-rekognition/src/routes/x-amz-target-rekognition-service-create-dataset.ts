import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateDatasetRouter = t.router({
  postXAmzTargetRekognitionServiceCreateDataset: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDatasetRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDatasetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
