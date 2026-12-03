import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        url: z
          .string()
          .nullable()
          .meta({ description: 'The URL of the notification.' })
          .exactOptional(),
        level: NotificationLevelSchema.exactOptional(),
        name: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The name of the notification.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .default('')
          .meta({ description: 'The description of the notification.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsServices: t.procedure.output(z.array(NameIdPairSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsTypes: t.procedure.output(z.array(NotificationTypeInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserId: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(NotificationResultDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdRead: t.procedure.input(z.object({ userId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsUserIdSummary: t.procedure
    .input(z.object({ userId: z.string() }))
    .output(NotificationsSummaryDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsUserIdUnread: t.procedure
    .input(z.object({ userId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
