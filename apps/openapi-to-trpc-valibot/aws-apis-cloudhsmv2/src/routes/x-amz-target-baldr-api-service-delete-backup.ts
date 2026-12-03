import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceDeleteBackupRouter = t.router({
  postXAmzTargetBaldrApiServiceDeleteBackup: t.procedure
    .input(DeleteBackupRequestSchema)
    .output(DeleteBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
