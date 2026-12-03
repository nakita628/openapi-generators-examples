import { initTRPC, TRPCError } from '@trpc/server'
import { GetSystemInfoResponseSchema } from '../components'

const t = initTRPC.create()

export const systemInfoRouter = t.router({
  getSystemInfo: t.procedure.output(GetSystemInfoResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
