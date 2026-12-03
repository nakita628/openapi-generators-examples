import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const trafficDistributionGroupsRouter = t.router({
  getTrafficDistributionGroups: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
          nextToken: v.string(),
          instanceId: v.pipe(
            v.string(),
            v.regex(
              /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
            ),
            v.minCodePoints(1),
            v.maxCodePoints(250),
          ),
          MaxResults: v.string(),
          NextToken: v.string(),
        }),
      ),
    )
    .output(ListTrafficDistributionGroupsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
