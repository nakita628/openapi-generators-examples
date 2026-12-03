import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  getPinsList: t.procedure
    .input(z.object({ token: z.string(), channel: z.string() }))
    .output(z.any().meta({ description: 'Schema for successful response from pins.list method' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
