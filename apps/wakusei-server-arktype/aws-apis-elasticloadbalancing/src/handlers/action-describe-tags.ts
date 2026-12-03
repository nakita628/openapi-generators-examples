import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema } from '../components'

export const getActionDescribeTags = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTags',
    description: 'Describes the tags associated with the specified load balancers.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(AccessPointNameSchema).array()).and(type('1 <= unknown[] <= 20')),
      ),
      Action: type("'DescribeTags'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTags = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTags',
    description: 'Describes the tags associated with the specified load balancers.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeTags'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
