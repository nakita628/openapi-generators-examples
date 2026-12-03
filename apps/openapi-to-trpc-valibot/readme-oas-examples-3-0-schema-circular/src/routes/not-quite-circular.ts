import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ZoneRulesSchema } from '../components'

const t = initTRPC.create()

export const notQuiteCircularRouter = t.router({
  postNotQuiteCircular: t.procedure
    .input(v.partial(v.object({ rules: ZoneRulesSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
