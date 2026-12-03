import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const scopeRouter = t.router({
  postScope: t.procedure
    .input(z.object({ test: z.int().exactOptional() }))
    .output(
      z.object({
        job: z.string().meta({ description: '20-character ID' }).exactOptional(),
        status: z.string().meta({ description: 'waiting' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getScopeJob: t.procedure
    .input(z.object({ job: z.string() }))
    .output(
      z.object({
        exp: z.int().exactOptional(),
        field: z.string().exactOptional(),
        sub: z
          .string()
          .meta({ description: 'base64safe encoded public signing key' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putScopeJob: t.procedure.input(z.object({ job: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postScopeJob: t.procedure
    .input(z.object({ job: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'confirmed' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScopeJob: t.procedure
    .input(z.object({ job: z.string() }))
    .output(z.object({ status: z.string().meta({ description: 'done' }).exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headScopeJob: t.procedure.input(z.object({ job: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
