import { os } from '@orpc/server'
import * as z from 'zod'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

export const getTrafficDistributionGroups = os
  .route({
    method: 'GET',
    path: '/traffic-distribution-groups',
    description: 'Lists traffic distribution groups.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(10),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
