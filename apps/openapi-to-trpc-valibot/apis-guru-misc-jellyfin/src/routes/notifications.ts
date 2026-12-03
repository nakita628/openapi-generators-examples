import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  NameIdPairSchema,
  NotificationLevelSchema,
  NotificationResultDtoSchema,
  NotificationTypeInfoSchema,
  NotificationsSummaryDtoSchema,
} from '../components'

const t = initTRPC.create()

export const NotificationsRouter = t.router({
  postNotificationsAdmin: t.procedure
    .input(
      v.object({
        url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The URL of the notification.')),
        ),
        level: v.optional(NotificationLevelSchema),
        name: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The name of the notification.'),
        ),
        description: v.pipe(
          v.optional(v.nullable(v.string()), ''),
          v.description('The description of the notification.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsServices: t.procedure.output(v.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure.output(v.array(NotificationTypeInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserId: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(NotificationResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdRead: t.procedure.input(v.object({ userId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserIdSummary: t.procedure
    .input(v.object({ userId: v.string() }))
    .output(NotificationsSummaryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdUnread: t.procedure
    .input(v.object({ userId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
