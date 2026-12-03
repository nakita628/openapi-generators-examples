import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationSubscriptionSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsSubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSubscriptionSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUnsubscribe: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSubscriptionSchema))
    .output(Schema.toStandardSchemaV1(OperationStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
