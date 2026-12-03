import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListCustomMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const customMetricsRouter = t.router({
  getCustomMetrics: t.procedure
    .input(
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListCustomMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
