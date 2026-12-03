import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const copyPadRouter = t.router({
  getCopyPad: t.procedure
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
        message: z
          .string()
          .meta({ examples: ['ok'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCopyPad: t.procedure
    .input(
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        code: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        data: z
          .object({})
          .meta({ examples: [null] })
          .exactOptional(),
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
