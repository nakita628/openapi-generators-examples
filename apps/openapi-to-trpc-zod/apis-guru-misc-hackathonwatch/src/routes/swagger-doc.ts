import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const swaggerDocRouter = t.router({
  getSwaggerDocNameJson: t.procedure.input(z.object({ name: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
