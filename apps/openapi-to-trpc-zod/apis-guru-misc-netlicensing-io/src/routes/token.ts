import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { NetlicensingSchema } from '../components'

const t = initTRPC.create()

export const tokenRouter = t.router({
  getToken: t.procedure.output(z.array(NetlicensingSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postToken: t.procedure.output(NetlicensingSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTokenTokenNumber: t.procedure
    .input(z.object({ tokenNumber: z.string() }))
    .output(NetlicensingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTokenTokenNumber: t.procedure
    .input(z.object({ tokenNumber: z.string() }))
    .output(NetlicensingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
