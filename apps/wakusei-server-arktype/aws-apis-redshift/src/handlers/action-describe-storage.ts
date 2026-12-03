import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDescribeStorage = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeStorage',
    description: 'Returns account level backups storage size and provisional storage.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStorage'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeStorage = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeStorage',
    description: 'Returns account level backups storage size and provisional storage.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeStorage'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
