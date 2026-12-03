import { initTRPC, TRPCError } from '@trpc/server'
import { AssignTapePoolInputSchema, AssignTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630AssignTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630AssignTapePool: t.procedure
    .input(AssignTapePoolInputSchema)
    .output(AssignTapePoolOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
