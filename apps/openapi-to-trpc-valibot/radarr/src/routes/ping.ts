import { initTRPC, TRPCError } from '@trpc/server'
import { PingResourceSchema } from '../components'

const t = initTRPC.create()

export const pingRouter = t.router({
  getPing: t.procedure.output(PingResourceSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headPing: t.procedure.output(PingResourceSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
