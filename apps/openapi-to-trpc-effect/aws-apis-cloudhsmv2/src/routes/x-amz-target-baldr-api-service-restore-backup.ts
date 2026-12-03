import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RestoreBackupRequestSchema, RestoreBackupResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetBaldrApiServiceRestoreBackupRouter = t.router({
  postXAmzTargetBaldrApiServiceRestoreBackup: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreBackupRequestSchema))
    .output(Schema.toStandardSchemaV1(RestoreBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
