import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApiResponseSchema } from '../components'

const t = initTRPC.create()

export const servicesRouter = t.router({
  getServices: t.procedure
    .input(v.object({ mobile: v.literal(1), funcs: v.literal('getLatestNewsForChatGPT') }))
    .output(ApiResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
