import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NotificationSchema, UpdateNotificationsRequestSchema } from '../components'

const t = initTRPC.create()

export const updateRouter = t.router({
  postUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateNotificationsRequestSchema))
    .output(Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
