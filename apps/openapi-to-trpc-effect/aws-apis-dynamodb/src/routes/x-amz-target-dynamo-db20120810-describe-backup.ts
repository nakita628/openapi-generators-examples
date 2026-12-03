import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeBackupInputSchema, DescribeBackupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeBackup: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeBackupInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeBackupOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
