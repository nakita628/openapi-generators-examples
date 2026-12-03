import { initTRPC, TRPCError } from '@trpc/server'
import { NotificationSubscriptionSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsSubscribe: t.procedure
    .input(NotificationSubscriptionSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUnsubscribe: t.procedure
    .input(NotificationSubscriptionSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
