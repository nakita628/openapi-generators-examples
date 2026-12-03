import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ridesRouter = t.router({
  getRidesId: t.procedure.input(v.object({ id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdCancel: t.procedure.input(v.object({ id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdCancelFees: t.procedure.input(v.object({ id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRidesIdEstimate: t.procedure.input(v.object({ id: v.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRidesIdReserve: t.procedure.input(v.object({ id: v.number() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
