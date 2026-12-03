import { initTRPC, TRPCError } from '@trpc/server'
import { CopyBackupRequestSchema, CopyBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CopyBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackup: t.procedure
    .input(CopyBackupRequestSchema)
    .output(CopyBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
