import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ontologyRouter = t.router({
  getOntologyOntAccId: t.procedure.input(v.object({ accId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOntologyTermAccId1AccId2: t.procedure
    .input(v.object({ accId1: v.string(), accId2: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOntologyTermAccId: t.procedure.input(v.object({ accId: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
