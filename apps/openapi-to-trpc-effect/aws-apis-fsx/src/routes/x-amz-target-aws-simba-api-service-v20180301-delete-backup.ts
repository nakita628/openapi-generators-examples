import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBackupRequestSchema, DeleteBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSSimbaAPIServiceV20180301DeleteBackupRouter = t.router({
  postXAmzTargetAWSSimbaAPIServiceV20180301DeleteBackup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
