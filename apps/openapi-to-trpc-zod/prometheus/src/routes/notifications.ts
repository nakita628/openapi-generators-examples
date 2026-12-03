import { initTRPC, TRPCError } from '@trpc/server'
import { NotificationsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure.output(NotificationsOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
