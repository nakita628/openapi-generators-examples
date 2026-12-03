import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const subscribeRouter = t.router({
  postSubscribe: t.procedure.input(z.object({ url: z.url().exactOptional() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
