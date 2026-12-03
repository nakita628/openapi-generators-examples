import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RestoreTableFromBackupInputSchema,
  RestoreTableFromBackupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810RestoreTableFromBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810RestoreTableFromBackup: t.procedure
    .input(Schema.toStandardSchemaV1(RestoreTableFromBackupInputSchema))
    .output(Schema.toStandardSchemaV1(RestoreTableFromBackupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
