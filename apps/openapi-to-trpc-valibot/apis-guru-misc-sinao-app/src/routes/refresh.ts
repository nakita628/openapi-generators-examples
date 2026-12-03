import { initTRPC, TRPCError } from '@trpc/server'
import { JsonWebTokenSchema } from '../components'

const t = initTRPC.create()

export const refreshRouter = t.router({
  getRefresh: t.procedure.output(JsonWebTokenSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
