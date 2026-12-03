import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPath: t.procedure
    .input(
      z.object({
        path: z.string().meta({ examples: ['/keys'] }),
        parameters: z.any().exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPath: t.procedure
    .input(
      z.object({
        path: z.string().meta({ examples: ['/keys'] }),
        parameters: z.any().exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPath: t.procedure
    .input(
      z.object({
        path: z.string().meta({ examples: ['/keys'] }),
        parameters: z.any().exactOptional(),
        body: z.object({}),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePath: t.procedure
    .input(
      z.object({
        path: z.string().meta({ examples: ['/keys'] }),
        parameters: z.any().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
