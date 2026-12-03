import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NotificationCountSchema, NotificationThreadSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      z.object({
        all: z.boolean().exactOptional(),
        'status-types': z.array(z.string()).exactOptional(),
        'subject-type': z.array(z.enum(['issue', 'pull', 'commit', 'repository'])).exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        before: z.iso.datetime({ offset: true }).exactOptional(),
        page: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(z.array(NotificationThreadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotifications: t.procedure
    .input(
      z.object({
        last_read_at: z.iso.datetime({ offset: true }).exactOptional(),
        all: z.string().exactOptional(),
        'status-types': z.array(z.string()).exactOptional(),
        'to-status': z.string().exactOptional(),
      }),
    )
    .output(z.array(NotificationThreadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsNew: t.procedure.output(NotificationCountSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNotificationsThreadsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(NotificationThreadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNotificationsThreadsId: t.procedure
    .input(z.object({ id: z.string(), 'to-status': z.string().default('read').exactOptional() }))
    .output(NotificationThreadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
