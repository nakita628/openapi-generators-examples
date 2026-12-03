import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPath: t.procedure
    .input(
      v.object({
        path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
        parameters: v.optional(v.any()),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      v.object({
        path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
        parameters: v.optional(v.any()),
        body: v.object({}),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(
      v.object({
        path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
        parameters: v.optional(v.any()),
        body: v.object({}),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      v.object({
        path: v.pipe(v.string(), v.metadata({ examples: ['/keys'] })),
        parameters: v.optional(v.any()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
