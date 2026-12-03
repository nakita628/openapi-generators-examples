import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDescribeLoggingStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoggingStatus',
    description:
      'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DescribeLoggingStatus'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeLoggingStatus = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeLoggingStatus',
    description:
      'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DescribeLoggingStatus'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
