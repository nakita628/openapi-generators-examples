import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const radioRouter = t.router({
  getRadio: t.procedure
    .input(z.object({ cursor: z.string().exactOptional() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadioCallSign: t.procedure
    .input(z.object({ callSign: z.string() }))
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRadioCallSignBroadcast: t.procedure.input(z.object({ callSign: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
