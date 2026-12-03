import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResponseItemSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBin: t.procedure
    .input(v.object({ bin: v.string(), api_key: v.string() }))
    .output(v.array(ResponseItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
