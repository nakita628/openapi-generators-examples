import { initTRPC, TRPCError } from '@trpc/server'
import { EndpointsSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  get: t.procedure.output(EndpointsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
