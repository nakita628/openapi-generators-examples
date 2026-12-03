import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const retreatsRouter = t.router({
  getRetreats: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRetreatsRetreat: t.procedure
    .input(z.object({ retreat: z.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
