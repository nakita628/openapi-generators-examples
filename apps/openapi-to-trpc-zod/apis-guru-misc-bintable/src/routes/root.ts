import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResponseItemSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getBin: t.procedure
    .input(z.object({ bin: z.string(), api_key: z.string() }))
    .output(z.array(ResponseItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
