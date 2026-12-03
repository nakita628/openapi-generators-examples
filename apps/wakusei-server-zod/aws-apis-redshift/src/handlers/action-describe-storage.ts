import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDescribeStorage = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStorage',
    description: 'Returns account level backups storage size and provisional storage.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStorage = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStorage',
    description: 'Returns account level backups storage size and provisional storage.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
