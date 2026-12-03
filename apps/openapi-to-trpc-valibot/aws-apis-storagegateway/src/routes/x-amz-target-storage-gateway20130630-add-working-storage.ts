import { initTRPC, TRPCError } from '@trpc/server'
import { AddWorkingStorageInputSchema, AddWorkingStorageOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AddWorkingStorageRouter = t.router({
  postXAmzTargetStorageGateway20130630AddWorkingStorage: t.procedure
    .input(AddWorkingStorageInputSchema)
    .output(AddWorkingStorageOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
