import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListCustomMetricsResponseSchema } from '../components'

const t = initTRPC.create()

export const customMetricsRouter = t.router({
  getCustomMetrics: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListCustomMetricsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
