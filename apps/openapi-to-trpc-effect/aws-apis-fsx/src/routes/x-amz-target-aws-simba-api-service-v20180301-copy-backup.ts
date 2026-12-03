import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CopyBackupRequestSchema, CopyBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CopyBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CopyBackup: t.procedure
    .input(Schema.toStandardSchemaV1(CopyBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(CopyBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
