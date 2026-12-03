import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeUploadBufferInputSchema, DescribeUploadBufferOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeUploadBufferRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeUploadBuffer: t.procedure
    .input(DescribeUploadBufferInputSchema)
    .output(DescribeUploadBufferOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
