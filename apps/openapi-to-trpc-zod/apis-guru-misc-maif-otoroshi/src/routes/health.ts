import { initTRPC, TRPCError } from '@trpc/server'
import { OtoroshiHealthSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(OtoroshiHealthSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
