import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const chartRouter = t.router({
  getChart: t.procedure
    .input(
      v.partial(
        v.object({
          chart: v.string(),
          width: v.pipe(v.number(), v.integer()),
          height: v.pipe(v.number(), v.integer()),
          format: v.string(),
          backgroundColor: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChart: t.procedure
    .input(
      v.partial(
        v.object({
          backgroundColor: v.pipe(v.string(), v.description('The background color of the chart.')),
          chart: v.pipe(v.object({}), v.description('The chart configuration in JSON format.')),
          format: v.pipe(
            v.string(),
            v.description("The output format of the chart, e.g., 'png', 'jpg', 'svg', or 'webp'."),
          ),
          height: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The height of the chart in pixels.'),
          ),
          width: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The width of the chart in pixels.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
