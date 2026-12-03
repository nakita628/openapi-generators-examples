import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribePartners = os
  .route({
    method: 'GET',
    path: '/#Action=DescribePartners',
    description: 'Returns information about the partner integrations defined for a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      AccountId: v.pipe(v.string(), v.regex(/^[0-9]+$/), v.codePoints(12)),
      ClusterIdentifier: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-]+$/), v.maxCodePoints(63)),
      DatabaseName: v.optional(
        v.pipe(v.string(), v.regex(/^[\p{L}_][\p{L}\p{N}@$#_]+$/u), v.maxCodePoints(127)),
      ),
      PartnerName: v.optional(
        v.pipe(v.string(), v.regex(/^[a-zA-Z0-9\-_]+$/), v.maxCodePoints(255)),
      ),
      Action: v.literal('DescribePartners'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('DescribePartners'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
