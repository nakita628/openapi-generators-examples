import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationPostRequestSchema, NotificationResponseSchema } from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotifications: t.procedure
    .input(Schema.toStandardSchemaV1(NotificationPostRequestSchema))
    .output(Schema.toStandardSchemaV1(NotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
