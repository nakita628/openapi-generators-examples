import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DeleteBackupRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DeleteBackup: t.procedure
    .input(DeleteBackupRequestSchema)
    .output(DeleteBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
