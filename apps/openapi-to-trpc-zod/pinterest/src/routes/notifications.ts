import { initTRPC, TRPCError } from '@trpc/server'
import { NotificationPostRequestSchema, NotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(NotificationPostRequestSchema)
    .output(NotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
