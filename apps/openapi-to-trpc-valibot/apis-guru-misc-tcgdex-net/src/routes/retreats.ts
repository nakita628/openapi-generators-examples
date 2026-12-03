import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const retreatsRouter = t.router({
  getRetreats: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRetreatsRetreat: t.procedure
    .input(v.object({ retreat: v.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
