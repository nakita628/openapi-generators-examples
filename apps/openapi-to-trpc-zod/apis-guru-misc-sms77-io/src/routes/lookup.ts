import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const lookupRouter = t.router({
  postLookup: t.procedure
    .input(
      z.object({ type: z.string(), number: z.array(z.string()), json: z.string().exactOptional() }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupCnam: t.procedure.input(z.object({ number: z.array(z.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupFormat: t.procedure.input(z.object({ number: z.array(z.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupHlr: t.procedure.input(z.object({ number: z.array(z.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupMnp: t.procedure
    .input(z.object({ number: z.array(z.string()), json: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
