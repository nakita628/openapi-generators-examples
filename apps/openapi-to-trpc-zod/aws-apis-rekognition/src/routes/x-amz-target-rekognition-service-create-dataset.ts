import { initTRPC, TRPCError } from '@trpc/server'
import { CreateDatasetRequestSchema, CreateDatasetResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateDatasetRouter = t.router({
  postXAmzTargetRekognitionServiceCreateDataset: t.procedure
    .input(CreateDatasetRequestSchema)
    .output(CreateDatasetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
