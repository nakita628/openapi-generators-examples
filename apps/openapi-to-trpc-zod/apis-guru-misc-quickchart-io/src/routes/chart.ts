import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
    .input(
      z.object({
        chart: z.string().exactOptional(),
        width: z.int().exactOptional(),
        height: z.int().exactOptional(),
        format: z.string().exactOptional(),
        backgroundColor: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(
      z.object({
        backgroundColor: z
          .string()
          .meta({ description: 'The background color of the chart.' })
          .exactOptional(),
        chart: z
          .object({})
          .meta({ description: 'The chart configuration in JSON format.' })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description: "The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'.",
          })
          .exactOptional(),
        height: z.int().meta({ description: 'The height of the chart in pixels.' }).exactOptional(),
        width: z.int().meta({ description: 'The width of the chart in pixels.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
