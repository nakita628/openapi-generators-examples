import { initTRPC, TRPCError } from '@trpc/server'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
