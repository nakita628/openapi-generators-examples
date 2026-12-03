import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationSchema, NotificationTypeSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          all: v.boolean(),
          userId: v.pipe(v.number(), v.integer()),
          deviceId: v.pipe(v.number(), v.integer()),
          groupId: v.pipe(v.number(), v.integer()),
          refresh: v.boolean(),
        }),
      ),
    )
    .output(v.array(NotificationSchema))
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
  getNotificationsTypes: t.procedure.output(v.array(NotificationTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putNotificationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        always: v.optional(v.boolean()),
        attributes: v.optional(v.partial(v.object({}))),
        calendarId: v.optional(v.pipe(v.number(), v.integer())),
        mail: v.optional(v.boolean()),
        sms: v.optional(v.boolean()),
        type: v.optional(v.string()),
        web: v.optional(v.boolean()),
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNotificationsId: t.procedure
    .input(v.object({ id: v.pipe(v.number(), v.integer()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
