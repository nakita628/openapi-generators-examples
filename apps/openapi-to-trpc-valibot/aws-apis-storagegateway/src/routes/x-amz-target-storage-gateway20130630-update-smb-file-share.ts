import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSMBFileShareInputSchema, UpdateSMBFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBFileShare: t.procedure
    .input(UpdateSMBFileShareInputSchema)
    .output(UpdateSMBFileShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
