import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ResourceArns: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceArnSchema),
      ),
      Tags: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagSchema).min(1),
      ),
      Action: z.literal('AddTags'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('AddTags'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
