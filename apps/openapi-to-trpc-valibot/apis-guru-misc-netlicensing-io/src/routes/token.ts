import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(v.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToken: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokenTokenNumber: t.procedure
    .input(v.object({ tokenNumber: v.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokenTokenNumber: t.procedure
    .input(v.object({ tokenNumber: v.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
