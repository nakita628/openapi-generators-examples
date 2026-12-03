import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResourceArnSchema } from '../components'

export const getActionDescribeTags = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTags',
    description:
      'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArns: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceArnSchema).array(),
      ),
      Action: type("'DescribeTags'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTags = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTags',
    description:
      'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DescribeTags'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
