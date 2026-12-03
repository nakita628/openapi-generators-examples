import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

export const getTrafficDistributionGroups = os
  .route({
    method: 'GET',
    path: '/traffic-distribution-groups',
    description: 'Lists traffic distribution groups.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 10 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(10),
        ),
      ),
      nextToken: v.optional(v.string()),
      instanceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
          ),
          v.minCodePoints(1),
          v.maxCodePoints(250),
        ),
      ),
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
    }),
  )
  .output(ListTrafficDistributionGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
