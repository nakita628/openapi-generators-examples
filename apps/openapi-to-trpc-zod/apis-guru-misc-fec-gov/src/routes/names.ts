import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const namesRouter = t.router({
  getNamesAuditCandidates: t.procedure
    .input(z.object({ api_key: z.string().default('DEMO_KEY'), q: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesAuditCommittees: t.procedure
    .input(z.object({ api_key: z.string().default('DEMO_KEY'), q: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesCandidates: t.procedure
    .input(z.object({ api_key: z.string().default('DEMO_KEY'), q: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNamesCommittees: t.procedure
    .input(z.object({ api_key: z.string().default('DEMO_KEY'), q: z.array(z.string()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
