import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const factRouter = t.router({
  getFact: t.procedure.input(v.partial(v.object({ id: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putFact: t.procedure
    .input(
      v.object({
        fact: v.string(),
        category: v.string(),
        subcategory: v.string(),
        tags: v.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFact: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactCategories: t.procedure
    .input(v.partial(v.object({ start: v.pipe(v.number(), v.integer()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactFod: t.procedure.input(v.partial(v.object({ category: v.string() }))).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactFodCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactNumbers: t.procedure
    .input(v.object({ number: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayBorn: t.procedure
    .input(v.partial(v.object({ month: v.string(), day: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayDied: t.procedure
    .input(v.partial(v.object({ month: v.string(), day: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayEvent: t.procedure
    .input(v.partial(v.object({ month: v.string(), day: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactRandom: t.procedure
    .input(v.partial(v.object({ category: v.string(), subcategory: v.string() })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactSearch: t.procedure
    .input(
      v.partial(v.object({ query: v.string(), category: v.string(), subcategory: v.string() })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
