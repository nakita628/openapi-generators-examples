import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteProgressUpdateStreamRequestSchema,
  DeleteProgressUpdateStreamResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDeleteProgressUpdateStreamRouter = t.router({
  postXAmzTargetAWSMigrationHubDeleteProgressUpdateStream: t.procedure
    .input(DeleteProgressUpdateStreamRequestSchema)
    .output(DeleteProgressUpdateStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
