import { initTRPC, TRPCError } from '@trpc/server'
import { TesServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const serviceInfoRouter = t.router({
  getServiceInfo: t.procedure.output(TesServiceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
