import { initTRPC, TRPCError } from '@trpc/server'
import { ModulesStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const modulesRouter = t.router({
  getModules: t.procedure.output(ModulesStatusResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
