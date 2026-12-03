import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const riddleRouter = t.router({
  getRiddle: t.procedure.input(v.partial(v.object({ id: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putRiddle: t.procedure
    .input(v.object({ question: v.string(), category: v.string(), answer: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRiddle: t.procedure
    .input(v.object({ question: v.string(), category: v.string(), answer: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRiddle: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRiddleRandom: t.procedure.input(v.partial(v.object({ category: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRiddleSearch: t.procedure
    .input(v.partial(v.object({ query: v.string(), category: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
