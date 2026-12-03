import { initTRPC, TRPCError } from '@trpc/server'
import { HealthCheckSchemaSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(HealthCheckSchemaSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
