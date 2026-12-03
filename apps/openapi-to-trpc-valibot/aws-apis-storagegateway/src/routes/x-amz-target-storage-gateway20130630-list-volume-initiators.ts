import { initTRPC, TRPCError } from '@trpc/server'
import { ListVolumeInitiatorsInputSchema, ListVolumeInitiatorsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumeInitiatorsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumeInitiators: t.procedure
    .input(ListVolumeInitiatorsInputSchema)
    .output(ListVolumeInitiatorsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
