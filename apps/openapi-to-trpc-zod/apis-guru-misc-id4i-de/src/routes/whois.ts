import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { WhoIsResponseSchema } from '../components'

const t = initTRPC.create()

export const whoisRouter = t.router({
  getWhoisId4n: t.procedure
    .input(z.object({ id4n: z.string() }))
    .output(WhoIsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
