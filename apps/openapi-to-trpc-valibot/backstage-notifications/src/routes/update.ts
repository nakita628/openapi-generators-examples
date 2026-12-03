import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NotificationSchema, UpdateNotificationsRequestSchema } from '../components'

const t = initTRPC.create()

export const updateRouter = t.router({
  postUpdate: t.procedure
    .input(UpdateNotificationsRequestSchema)
    .output(v.array(NotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
