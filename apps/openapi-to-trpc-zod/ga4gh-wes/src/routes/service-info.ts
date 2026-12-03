import { initTRPC, TRPCError } from '@trpc/server'
import { ServiceInfoSchema } from '../components'

const t = initTRPC.create()

export const serviceInfoRouter = t.router({
  getServiceInfo: t.procedure.output(ServiceInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
