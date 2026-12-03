import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResourceArnSchema, TagSchema } from '../components'

export const getActionAddTags = os
  .route({
    method: 'GET',
    path: '/#Action=AddTags',
    description:
      '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      ResourceArns: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ResourceArnSchema).array(),
      ),
      Tags: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TagSchema).array()).and(type('unknown[] >= 1')),
      ),
      Action: type("'AddTags'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAddTags = os
  .route({
    method: 'POST',
    path: '/#Action=AddTags',
    description:
      '<p>Adds the specified tags to the specified Elastic Load Balancing resource. You can tag your Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, and rules.</p> <p>Each tag consists of a key and an optional value. If a resource already has a tag with the same key, <code>AddTags</code> updates its value.</p>',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'AddTags'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
