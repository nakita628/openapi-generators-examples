import { initTRPC, TRPCError } from '@trpc/server'
import { AppPkgNotificationSchema } from '../components'

const t = initTRPC.create()

export const userDefinedNotificationRouter = t.router({
  postUserDefinedNotification: t.procedure.input(AppPkgNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
