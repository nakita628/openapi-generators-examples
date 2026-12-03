import { initTRPC, TRPCError } from '@trpc/server'
import { NotificationStatusSchema } from '../components'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus: t.procedure.output(NotificationStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
