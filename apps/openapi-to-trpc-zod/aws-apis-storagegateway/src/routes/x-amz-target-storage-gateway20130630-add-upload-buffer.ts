import { initTRPC, TRPCError } from '@trpc/server'
import { AddUploadBufferInputSchema, AddUploadBufferOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddUploadBufferRouter = t.router({
  postXAmzTargetStorageGateway20130630AddUploadBuffer: t.procedure
    .input(AddUploadBufferInputSchema)
    .output(AddUploadBufferOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
