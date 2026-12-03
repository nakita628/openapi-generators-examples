import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ZoneRulesSchema } from '../components'

const t = initTRPC.create()

export const notQuiteCircularRouter = t.router({
  postNotQuiteCircular: t.procedure
    .input(z.object({ rules: ZoneRulesSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
