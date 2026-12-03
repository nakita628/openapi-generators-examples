import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeUploadBufferInputSchema, DescribeUploadBufferOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630DescribeUploadBufferRouter = t.router({
  postXAmzTargetStorageGateway20130630DescribeUploadBuffer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeUploadBufferInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeUploadBufferOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
