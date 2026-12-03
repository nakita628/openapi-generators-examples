import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StopServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStopServerRouter = t.router({
  postXAmzTargetTransferServiceStopServer: t.procedure
    .input(Schema.toStandardSchemaV1(StopServerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
