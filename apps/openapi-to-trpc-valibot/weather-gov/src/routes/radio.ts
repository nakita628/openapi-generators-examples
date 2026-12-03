import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const radioRouter = t.router({
  getRadio: t.procedure
    .input(v.partial(v.object({ cursor: v.string() })))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadioCallSign: t.procedure
    .input(v.object({ callSign: v.string() }))
    .output(v.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadioCallSignBroadcast: t.procedure.input(v.object({ callSign: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
