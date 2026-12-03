import { initTRPC, TRPCError } from '@trpc/server'
import { CreateCollectionRequestSchema, CreateCollectionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceCreateCollectionRouter = t.router({
  postXAmzTargetRekognitionServiceCreateCollection: t.procedure
    .input(CreateCollectionRequestSchema)
    .output(CreateCollectionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
