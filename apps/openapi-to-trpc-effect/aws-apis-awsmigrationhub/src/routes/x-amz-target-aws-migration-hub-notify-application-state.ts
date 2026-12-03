import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  NotifyApplicationStateRequestSchema,
  NotifyApplicationStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubNotifyApplicationStateRouter = t.router({
  postXAmzTargetAWSMigrationHubNotifyApplicationState: t.procedure
    .input(Schema.toStandardSchemaV1(NotifyApplicationStateRequestSchema))
    .output(Schema.toStandardSchemaV1(NotifyApplicationStateResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
