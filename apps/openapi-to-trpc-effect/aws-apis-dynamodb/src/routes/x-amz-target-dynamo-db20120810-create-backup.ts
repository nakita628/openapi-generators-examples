import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateBackupInputSchema, CreateBackupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810CreateBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810CreateBackup: t.procedure
    .input(Schema.toStandardSchemaV1(CreateBackupInputSchema))
    .output(Schema.toStandardSchemaV1(CreateBackupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
