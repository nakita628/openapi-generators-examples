import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const createDiffHTMLRouter = t.router({
  getCreateDiffHTML: t.procedure
    .input(
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({}).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCreateDiffHTML: t.procedure
    .input(
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z.object({}).exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
