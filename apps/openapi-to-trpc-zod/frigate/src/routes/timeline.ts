import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const timelineRouter = t.router({
  getTimeline: t.procedure
    .input(
      z.object({
        camera: z.string().default('all').exactOptional(),
        limit: z.int().default(100).exactOptional(),
        source_id: z.union([z.string(), z.null()]).exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTimelineHourly: t.procedure
    .input(
      z.object({
        cameras: z.union([z.string(), z.null()]).default('all').exactOptional(),
        labels: z.union([z.string(), z.null()]).default('all').exactOptional(),
        after: z.union([z.number(), z.null()]).exactOptional(),
        before: z.union([z.number(), z.null()]).exactOptional(),
        limit: z.union([z.int(), z.null()]).default(200).exactOptional(),
        timezone: z.union([z.string(), z.null()]).default('UTC').exactOptional(),
      }),
    )
    .output(z.any())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
