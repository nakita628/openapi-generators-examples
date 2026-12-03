import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

export const getActionRemoveTags = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTags',
    description: 'Removes one or more tags from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    type({
      LoadBalancerNames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AccessPointNameSchema).array(),
      ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagKeyOnlySchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: type("'RemoveTags'"),
      Version: type("'2012-06-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveTags = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveTags',
    description: 'Removes one or more tags from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'RemoveTags'"), Version: type("'2012-06-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
