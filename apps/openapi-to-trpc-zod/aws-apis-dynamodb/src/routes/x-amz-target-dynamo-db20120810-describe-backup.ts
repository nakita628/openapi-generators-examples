import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeBackupInputSchema, DescribeBackupOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeBackup: t.procedure
    .input(DescribeBackupInputSchema)
    .output(DescribeBackupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
