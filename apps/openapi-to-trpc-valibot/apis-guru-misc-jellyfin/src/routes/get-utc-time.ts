import { initTRPC, TRPCError } from '@trpc/server'
import { UtcTimeResponseSchema } from '../components'

const t = initTRPC.create()

export const GetUtcTimeRouter = t.router({
  getGetUtcTime: t.procedure.output(UtcTimeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
