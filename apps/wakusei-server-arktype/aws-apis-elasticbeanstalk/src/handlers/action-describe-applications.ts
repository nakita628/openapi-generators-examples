import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApplicationNameSchema } from '../components'

export const getActionDescribeApplications = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeApplications',
    description: 'Returns the descriptions of existing applications.',
    successDescription: 'Success',
  })
  .input(
    type({
      'ApplicationNames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ApplicationNameSchema).array(),
      ),
      Action: type("'DescribeApplications'"),
      Version: type("'2010-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeApplications = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeApplications',
    description: 'Returns the descriptions of existing applications.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeApplications'"), Version: type("'2010-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
