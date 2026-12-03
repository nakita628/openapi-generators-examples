import { os } from '@orpc/server'
import * as v from 'valibot'
import { ResourceArnSchema, TagKeySchema } from '../components'

export const getActionRemoveTags = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTags',
    description:
      'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ResourceArns: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ResourceArnSchema),
      ),
      TagKeys: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeySchema),
      ),
      Action: v.literal('RemoveTags'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRemoveTags = os
  .route({
    method: 'POST',
    path: '/#Action=RemoveTags',
    description:
      'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
