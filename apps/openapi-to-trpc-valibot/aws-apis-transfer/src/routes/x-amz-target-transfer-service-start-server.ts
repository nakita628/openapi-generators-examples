import { initTRPC, TRPCError } from '@trpc/server'
import { StartServerRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTransferServiceStartServerRouter = t.router({
  postXAmzTargetTransferServiceStartServer: t.procedure
    .input(StartServerRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
