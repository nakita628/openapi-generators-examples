import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteProgressUpdateStreamRequestSchema,
  DeleteProgressUpdateStreamResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubDeleteProgressUpdateStreamRouter = t.router({
  postXAmzTargetAWSMigrationHubDeleteProgressUpdateStream: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProgressUpdateStreamRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProgressUpdateStreamResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
