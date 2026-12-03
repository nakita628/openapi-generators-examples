import { initTRPC, TRPCError } from '@trpc/server'
import { CreateSMBFileShareInputSchema, CreateSMBFileShareOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateSMBFileShareRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateSMBFileShare: t.procedure
    .input(CreateSMBFileShareInputSchema)
    .output(CreateSMBFileShareOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
