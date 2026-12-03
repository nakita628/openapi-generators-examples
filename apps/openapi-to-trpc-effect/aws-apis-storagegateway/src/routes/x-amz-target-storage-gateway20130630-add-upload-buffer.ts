import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddUploadBufferInputSchema, AddUploadBufferOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddUploadBufferRouter = t.router({
  postXAmzTargetStorageGateway20130630AddUploadBuffer: t.procedure
    .input(Schema.toStandardSchemaV1(AddUploadBufferInputSchema))
    .output(Schema.toStandardSchemaV1(AddUploadBufferOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
