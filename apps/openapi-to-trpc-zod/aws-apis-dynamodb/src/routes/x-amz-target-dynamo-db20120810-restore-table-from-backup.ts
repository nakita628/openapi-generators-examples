import { initTRPC, TRPCError } from '@trpc/server'
import {
  RestoreTableFromBackupInputSchema,
  RestoreTableFromBackupOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810RestoreTableFromBackupRouter = t.router({
  postXAmzTargetDynamoDB20120810RestoreTableFromBackup: t.procedure
    .input(RestoreTableFromBackupInputSchema)
    .output(RestoreTableFromBackupOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
