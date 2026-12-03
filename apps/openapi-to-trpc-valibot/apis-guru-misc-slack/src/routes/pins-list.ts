import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const pinsListRouter = t.router({
  getPinsList: t.procedure
    .input(v.object({ token: v.string(), channel: v.string() }))
    .output(v.pipe(v.any(), v.description('Schema for successful response from pins.list method')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
