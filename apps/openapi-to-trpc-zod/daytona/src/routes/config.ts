import { initTRPC, TRPCError } from '@trpc/server'
import { DaytonaConfigurationSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(DaytonaConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
