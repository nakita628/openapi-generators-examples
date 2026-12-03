import { initTRPC, TRPCError } from '@trpc/server'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const stopscansRouter = t.router({
  getStopscans: t.procedure.output(ApiResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
