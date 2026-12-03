import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WhoIsResponseSchema } from '../components'

const t = initTRPC.create()

export const whoisRouter = t.router({
  getWhoisId4n: t.procedure
    .input(v.object({ id4n: v.string() }))
    .output(WhoIsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
