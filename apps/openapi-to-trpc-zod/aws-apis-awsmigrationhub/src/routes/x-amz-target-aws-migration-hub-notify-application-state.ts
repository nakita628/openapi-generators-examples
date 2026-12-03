import { initTRPC, TRPCError } from '@trpc/server'
import {
  NotifyApplicationStateRequestSchema,
  NotifyApplicationStateResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSMigrationHubNotifyApplicationStateRouter = t.router({
  postXAmzTargetAWSMigrationHubNotifyApplicationState: t.procedure
    .input(NotifyApplicationStateRequestSchema)
    .output(NotifyApplicationStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
