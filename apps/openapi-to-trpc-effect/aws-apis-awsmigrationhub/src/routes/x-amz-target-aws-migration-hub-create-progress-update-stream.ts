import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateProgressUpdateStreamRequestSchema,
  CreateProgressUpdateStreamResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubCreateProgressUpdateStreamRouter = t.router({
  postXAmzTargetAWSMigrationHubCreateProgressUpdateStream: t.procedure
    .input(Schema.toStandardSchemaV1(CreateProgressUpdateStreamRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateProgressUpdateStreamResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
