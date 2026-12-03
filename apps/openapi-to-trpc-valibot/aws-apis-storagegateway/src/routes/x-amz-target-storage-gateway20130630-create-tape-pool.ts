import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTapePoolInputSchema, CreateTapePoolOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapePoolRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapePool: t.procedure
    .input(CreateTapePoolInputSchema)
    .output(CreateTapePoolOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
