import { initTRPC, TRPCError } from '@trpc/server'
import { FDXNotificationSchema } from '../components'

const t = initTRPC.create()

export const fdxRouter = t.router({
  postFdxNotifications: t.procedure.input(FDXNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
