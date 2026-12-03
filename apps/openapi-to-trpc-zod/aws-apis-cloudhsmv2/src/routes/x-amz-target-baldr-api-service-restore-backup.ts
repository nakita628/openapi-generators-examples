import { initTRPC, TRPCError } from '@trpc/server'
import { RestoreBackupRequestSchema, RestoreBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceRestoreBackupRouter = t.router({
  postXAmzTargetBaldrApiServiceRestoreBackup: t.procedure
    .input(RestoreBackupRequestSchema)
    .output(RestoreBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
