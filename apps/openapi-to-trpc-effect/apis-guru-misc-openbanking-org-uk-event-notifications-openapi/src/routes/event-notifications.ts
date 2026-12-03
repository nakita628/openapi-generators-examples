import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const eventNotificationsRouter = t.router({
  postEventNotifications: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
