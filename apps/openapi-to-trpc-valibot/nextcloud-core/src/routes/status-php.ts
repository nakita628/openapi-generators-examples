import { initTRPC, TRPCError } from '@trpc/server'
import { StatusSchema } from '../components'

const t = initTRPC.create()

export const statusPhpRouter = t.router({
  getStatusPhp: t.procedure.output(StatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
