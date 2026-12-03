import { initTRPC, TRPCError } from '@trpc/server'
import { ProcessSchema } from '../components'

const t = initTRPC.create()

export const processesRouter = t.router({
  getProcesses: t.procedure.output(ProcessSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
