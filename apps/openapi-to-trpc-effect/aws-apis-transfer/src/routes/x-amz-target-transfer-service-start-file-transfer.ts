import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartFileTransferRequestSchema, StartFileTransferResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStartFileTransferRouter = t.router({
  postXAmzTargetTransferServiceStartFileTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(StartFileTransferRequestSchema))
    .output(Schema.toStandardSchemaV1(StartFileTransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
