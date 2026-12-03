import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        notification_setting_id: z.array(z.string()).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        search: z.string().max(100).exactOptional(),
        status: z.array(NotificationStatusQueryEnumSchema).exactOptional(),
        filter: z.string().exactOptional(),
        to: z.string().exactOptional(),
        from: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(NotificationSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationId: t.procedure
    .input(z.object({ notification_id: z.string() }))
    .output(z.object({ data: NotificationSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNotificationIdLogs: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        notification_id: z.string(),
      }),
    )
    .output(z.object({ data: z.array(NotificationLogSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsNotificationIdReplay: t.procedure
    .input(z.object({ notification_id: z.string() }))
    .output(z.object({ data: NotificationReplaySchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
