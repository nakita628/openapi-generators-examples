import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const lookupRouter = t.router({
  postLookup: t.procedure
    .input(
      v.object({ type: v.string(), number: v.array(v.string()), json: v.optional(v.string()) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLookupCnam: t.procedure.input(v.object({ number: v.array(v.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupFormat: t.procedure.input(v.object({ number: v.array(v.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupHlr: t.procedure.input(v.object({ number: v.array(v.string()) })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postLookupMnp: t.procedure
    .input(v.object({ number: v.array(v.string()), json: v.optional(v.string()) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
