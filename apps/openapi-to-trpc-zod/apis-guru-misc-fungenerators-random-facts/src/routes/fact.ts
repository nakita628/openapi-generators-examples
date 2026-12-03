import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const factRouter = t.router({
  getFact: t.procedure.input(z.object({ id: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putFact: t.procedure
    .input(
      z.object({
        fact: z.string(),
        category: z.string(),
        subcategory: z.string(),
        tags: z.string(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFact: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactCategories: t.procedure.input(z.object({ start: z.int().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactFod: t.procedure.input(z.object({ category: z.string().exactOptional() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactFodCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactNumbers: t.procedure.input(z.object({ number: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFactOnthisdayBorn: t.procedure
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayDied: t.procedure
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactOnthisdayEvent: t.procedure
    .input(z.object({ month: z.string().exactOptional(), day: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactRandom: t.procedure
    .input(
      z.object({ category: z.string().exactOptional(), subcategory: z.string().exactOptional() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactSearch: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        category: z.string().exactOptional(),
        subcategory: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
