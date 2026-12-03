import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  MetaSchema,
  NotificationLogSchema,
  NotificationReplaySchema,
  NotificationSchema,
  NotificationStatusQueryEnumSchema,
  PaginatedMetaSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        notification_setting_id: v.optional(v.array(v.string())),
        order_by: v.optional(v.string(), 'id[DESC]'),
        search: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        status: v.optional(v.array(NotificationStatusQueryEnumSchema)),
        filter: v.optional(v.string()),
        to: v.optional(v.string()),
        from: v.optional(v.string()),
      }),
    )
    .output(v.object({ data: v.array(NotificationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationId: t.procedure
    .input(v.object({ notification_id: v.string() }))
    .output(v.object({ data: NotificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationIdLogs: t.procedure
    .input(
      v.object({
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        notification_id: v.string(),
      }),
    )
    .output(v.object({ data: v.array(NotificationLogSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationIdReplay: t.procedure
    .input(v.object({ notification_id: v.string() }))
    .output(v.object({ data: NotificationReplaySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
