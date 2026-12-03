import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateSMBLocalGroupsInputSchema, UpdateSMBLocalGroupsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630UpdateSMBLocalGroupsRouter = t.router({
  postXAmzTargetStorageGateway20130630UpdateSMBLocalGroups: t.procedure
    .input(UpdateSMBLocalGroupsInputSchema)
    .output(UpdateSMBLocalGroupsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
