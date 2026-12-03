import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateVolumeFromBackupRequestSchema,
  CreateVolumeFromBackupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateVolumeFromBackup: t.procedure
    .input(CreateVolumeFromBackupRequestSchema)
    .output(CreateVolumeFromBackupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
