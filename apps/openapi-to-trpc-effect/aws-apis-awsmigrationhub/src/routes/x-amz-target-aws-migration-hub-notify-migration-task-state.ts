import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyMigrationTaskStateRequestSchema,
  NotifyMigrationTaskStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubNotifyMigrationTaskStateRouter = t.router({
  postXAmzTargetAWSMigrationHubNotifyMigrationTaskState: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyMigrationTaskStateRequestSchema))
    .output(Schema.toStandardSchemaV1(NotifyMigrationTaskStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
