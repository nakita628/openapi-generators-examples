import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(0).exactOptional(),
        orderField: OrderFieldSchema.exactOptional(),
        topic: z.string().exactOptional(),
        search: z.string().exactOptional(),
        read: z.enum(['true', 'false']).exactOptional(),
        saved: z.enum(['true', 'false']).exactOptional(),
        createdAfter: z.string().exactOptional(),
        minimumSeverity: NotificationSeveritySchema.exactOptional(),
      }),
    )
    .output(ListNotificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(NotificationSendOptionsSchema)
    .output(z.array(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUpdate: t.procedure
    .input(UpdateNotificationsRequestSchema)
    .output(z.array(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
