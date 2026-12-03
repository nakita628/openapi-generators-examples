import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const globalwinescoresRouter = t.router({
  getGlobalwinescores: t.procedure
    .input(
      z.object({
        wine_id: z.array(z.int()).exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.boolean().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGlobalwinescoresLatest: t.procedure
    .input(
      z.object({
        wine_id: z.array(z.int()).exactOptional(),
        vintage: z.string().exactOptional(),
        color: z.enum(['red', 'white', 'pink']).exactOptional(),
        is_primeurs: z.boolean().default(false).exactOptional(),
        lwin: z.string().exactOptional(),
        lwin_11: z.string().exactOptional(),
        limit: z.int().min(0).default(100).exactOptional(),
        offset: z.int().min(0).exactOptional(),
        ordering: z.enum(['date', '-date', 'score', '-score']).default('-date').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
