import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ridesRouter = t.router({
  getRidesId: t.procedure.input(z.object({ id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdCancel: t.procedure.input(z.object({ id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdCancelFees: t.procedure.input(z.object({ id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdEstimate: t.procedure.input(z.object({ id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRidesIdReserve: t.procedure.input(z.object({ id: z.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
