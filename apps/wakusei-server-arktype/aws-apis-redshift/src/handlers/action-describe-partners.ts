import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribePartners = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePartners',
    description: 'Returns information about the partner integrations defined for a cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      AccountId: type('string')
        .and(/^[0-9]+$/)
        .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters')),
      ClusterIdentifier: type('string')
        .and(/^[a-zA-Z0-9\-]+$/)
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters')),
      'DatabaseName?': type('string')
        .and(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u)
        .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters')),
      'PartnerName?': type('string')
        .and(/^[a-zA-Z0-9\-_]+$/)
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      Action: type("'DescribePartners'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribePartners = os
  .route({
    method: 'POST',
    path: '/#Action=DescribePartners',
    description: 'Returns information about the partner integrations defined for a cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribePartners'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
