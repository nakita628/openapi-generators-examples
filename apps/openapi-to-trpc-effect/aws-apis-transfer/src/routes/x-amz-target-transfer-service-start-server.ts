import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StartServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStartServerRouter = t.router({
  postXAmzTargetTransferServiceStartServer: t.procedure
    .input(Schema.toStandardSchemaV1(StartServerRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
