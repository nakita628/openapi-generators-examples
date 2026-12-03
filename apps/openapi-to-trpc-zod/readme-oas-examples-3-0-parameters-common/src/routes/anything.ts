import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const anythingRouter = t.router({
  getAnythingId: t.procedure.input(z.object({ id: z.number() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAnythingId: t.procedure
    .input(z.object({ id: z.number(), limit: z.int().min(1).max(50).default(20).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdAction: t.procedure
    .input(z.object({ id: z.number(), action: z.enum(['lists', 'statistics']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdActionId: t.procedure
    .input(z.object({ id: z.number(), action: z.enum(['lists', 'statistics']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAnythingIdOverride: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
