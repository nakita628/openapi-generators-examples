import { initTRPC, TRPCError } from '@trpc/server'
import { AlertsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure.output(AlertsOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
