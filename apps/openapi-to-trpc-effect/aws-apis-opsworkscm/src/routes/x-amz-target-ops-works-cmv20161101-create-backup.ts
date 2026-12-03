import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBackupRequestSchema, CreateBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101CreateBackupRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101CreateBackup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
