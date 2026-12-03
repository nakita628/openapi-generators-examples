import { initTRPC, TRPCError } from '@trpc/server'
import { UpdateNotificationRequestSchema, UpdateNotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayUpdateNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayUpdateNotification: t.procedure
    .input(UpdateNotificationRequestSchema)
    .output(UpdateNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
