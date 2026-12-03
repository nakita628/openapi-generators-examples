import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesAuditCandidates: t.procedure
    .input(v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), q: v.array(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesAuditCommittees: t.procedure
    .input(v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), q: v.array(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesCandidates: t.procedure
    .input(v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), q: v.array(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesCommittees: t.procedure
    .input(v.object({ api_key: v.optional(v.string(), 'DEMO_KEY'), q: v.array(v.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
