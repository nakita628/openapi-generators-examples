import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const mosaikRouter = t.router({
  getMosaikBabelfee: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBabelfeeNewoffer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMosaikBabelfeeNewofferDoit: t.procedure
    .input(v.record(v.string(), v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMosaikBabelfeeNewofferNewInput: t.procedure
    .input(v.record(v.string(), v.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMosaikBabelfeeNotificationcheck: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBoxconsolidation: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBoxconsolidationConsolidateP2pkaddress: t.procedure
    .input(v.object({ p2pkaddress: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMosaikTokenburn: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikTokenburnGetUuid: t.procedure.input(v.object({ uuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMosaikTokenburnPrepare: t.procedure.input(v.record(v.string(), v.object({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
