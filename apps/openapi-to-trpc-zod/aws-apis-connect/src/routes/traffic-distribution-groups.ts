import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const trafficDistributionGroupsRouter = t.router({
  getTrafficDistributionGroups: t.procedure
    .input(
      z.object({
        maxResults: z.int().min(1).max(10).exactOptional(),
        nextToken: z.string().exactOptional(),
        instanceId: z
          .string()
          .regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          )
          .min(1)
          .max(250)
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    )
    .output(ListTrafficDistributionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
