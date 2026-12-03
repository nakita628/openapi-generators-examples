import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListNotificationsResponseSchema,
  NotificationSchema,
  NotificationSendOptionsSchema,
  NotificationSeveritySchema,
  OrderFieldSchema,
  UpdateNotificationsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          orderField: Schema.optionalKey(OrderFieldSchema),
          topic: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          read: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          saved: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          createdAfter: Schema.optionalKey(Schema.String),
          minimumSeverity: Schema.optionalKey(NotificationSeveritySchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListNotificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationSendOptionsSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
