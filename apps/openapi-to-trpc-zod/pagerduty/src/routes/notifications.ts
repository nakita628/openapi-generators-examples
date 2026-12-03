import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationSchema, PaginationSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        time_zone: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }),
        until: z.iso.datetime({ offset: true }),
        filter: z
          .enum([
            'sms_notification',
            'email_notification',
            'phone_notification',
            'push_notification',
          ])
          .exactOptional(),
        'include[]': z.literal('users').exactOptional(),
      }),
    )
    .output(
      z.intersection(PaginationSchema, z.object({ notifications: z.array(NotificationSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
