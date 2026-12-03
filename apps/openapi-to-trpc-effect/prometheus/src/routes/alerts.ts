import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AlertsOutputBodySchema } from '../components'

const t = initTRPC.create()

export const alertsRouter = t.router({
  getAlerts: t.procedure.output(Schema.toStandardSchemaV1(AlertsOutputBodySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
