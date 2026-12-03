import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSchema, NotificationTypeSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        userId: z.int().exactOptional(),
        deviceId: z.int().exactOptional(),
        groupId: z.int().exactOptional(),
        refresh: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(NotificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(NotificationSchema)
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsTest: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure.output(z.array(NotificationTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putNotificationsId: t.procedure
    .input(
      z.object({
        id: z.int(),
        always: z.boolean().exactOptional(),
        attributes: z.object({}).exactOptional(),
        calendarId: z.int().exactOptional(),
        mail: z.boolean().exactOptional(),
        sms: z.boolean().exactOptional(),
        type: z.string().exactOptional(),
        web: z.boolean().exactOptional(),
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure.input(z.object({ id: z.int() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
