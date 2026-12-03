import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateFileSystemFromBackupRequestSchema,
  CreateFileSystemFromBackupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackup: t.procedure
    .input(CreateFileSystemFromBackupRequestSchema)
    .output(CreateFileSystemFromBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
