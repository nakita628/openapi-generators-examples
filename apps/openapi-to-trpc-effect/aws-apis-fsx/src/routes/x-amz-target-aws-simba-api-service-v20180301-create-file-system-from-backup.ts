import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateFileSystemFromBackupRequestSchema,
  CreateFileSystemFromBackupResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301CreateFileSystemFromBackup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFileSystemFromBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFileSystemFromBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
