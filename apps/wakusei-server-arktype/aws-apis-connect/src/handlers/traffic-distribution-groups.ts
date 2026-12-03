import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTrafficDistributionGroupsResponseSchema } from '../components'

export const getTrafficDistributionGroups = os
  .route({
    method: 'GET',
    path: '/traffic-distribution-groups',
    description: 'Lists traffic distribution groups.',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 10'),
      'nextToken?': type('string'),
      'instanceId?': type('string')
        .and(
          /^(arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9]{1}:[0-9]{1,20}:instance\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/,
        )
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
    }),
  )
  .output(ListTrafficDistributionGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
