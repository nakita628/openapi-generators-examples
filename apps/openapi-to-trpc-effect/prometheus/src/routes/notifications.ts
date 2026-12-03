import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .output(Schema.toStandardSchemaV1(NotificationsOutputBodySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
