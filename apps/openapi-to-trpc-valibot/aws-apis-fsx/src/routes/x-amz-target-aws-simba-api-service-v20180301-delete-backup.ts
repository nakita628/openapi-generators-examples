import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackup: t.procedure
    .input(DeleteBackupRequestSchema)
    .output(DeleteBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
