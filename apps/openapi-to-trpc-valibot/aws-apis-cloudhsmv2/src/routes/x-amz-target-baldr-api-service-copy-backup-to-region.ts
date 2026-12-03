import { initTRPC, TRPCError } from '@trpc/server'
import { CopyBackupToRegionRequestSchema, CopyBackupToRegionResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceCopyBackupToRegionRouter = t.router({
  postXAmzTargetBaldrApiServiceCopyBackupToRegion: t.procedure
    .input(CopyBackupToRegionRequestSchema)
    .output(CopyBackupToRegionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
