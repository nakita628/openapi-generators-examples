import { initTRPC, TRPCError } from '@trpc/server'
import { CreateBackupRequestSchema, CreateBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateBackup: t.procedure
    .input(CreateBackupRequestSchema)
    .output(CreateBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
