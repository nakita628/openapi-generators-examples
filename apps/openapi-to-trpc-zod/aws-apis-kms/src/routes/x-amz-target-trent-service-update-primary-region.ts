import { initTRPC, TRPCError } from '@trpc/server'
import { UpdatePrimaryRegionRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTrentServiceUpdatePrimaryRegionRouter = t.router({
  postXAmzTargetTrentServiceUpdatePrimaryRegion: t.procedure
    .input(UpdatePrimaryRegionRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
