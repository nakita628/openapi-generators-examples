import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const mosaikRouter = t.router({
  getMosaikBabelfee: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikBabelfeeNewoffer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMosaikBabelfeeNewofferDoit: t.procedure
    .input(z.record(z.string(), z.object({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMosaikBabelfeeNewofferNewInput: t.procedure
    .input(z.record(z.string(), z.object({})))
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
    .input(z.object({ p2pkaddress: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMosaikTokenburn: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMosaikTokenburnGetUuid: t.procedure.input(z.object({ uuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMosaikTokenburnPrepare: t.procedure.input(z.record(z.string(), z.object({}))).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
