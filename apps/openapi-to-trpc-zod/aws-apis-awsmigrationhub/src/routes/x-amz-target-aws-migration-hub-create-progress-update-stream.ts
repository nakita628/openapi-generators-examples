import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateProgressUpdateStreamRequestSchema,
  CreateProgressUpdateStreamResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubCreateProgressUpdateStreamRouter = t.router({
  postXAmzTargetAWSMigrationHubCreateProgressUpdateStream: t.procedure
    .input(CreateProgressUpdateStreamRequestSchema)
    .output(CreateProgressUpdateStreamResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
