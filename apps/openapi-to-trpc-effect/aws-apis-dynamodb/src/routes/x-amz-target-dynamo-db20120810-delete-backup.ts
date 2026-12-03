import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteBackupInputSchema, DeleteBackupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DeleteBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810DeleteBackup: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteBackupInputSchema))
    .output(Schema.toStandardSchemaV1(DeleteBackupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
