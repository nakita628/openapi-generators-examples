import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeLoggingStatus = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeLoggingStatus',
    description:
      'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      ClusterIdentifier: z.string().max(2147483647),
      Action: z.literal('DescribeLoggingStatus'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('DescribeLoggingStatus'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
