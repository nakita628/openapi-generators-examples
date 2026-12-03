import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rangeRouter = t.router({
  getRangeNumbytes: t.procedure.input(z.object({ numbytes: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
