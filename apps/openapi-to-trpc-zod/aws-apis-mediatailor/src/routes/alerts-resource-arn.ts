import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAlertsResponseSchema } from '../components'

const t = initTRPC.create()

export const alertsResourceArnRouter = t.router({
  getAlertsResourceArn: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(100).exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceArn: z.string(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListAlertsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
