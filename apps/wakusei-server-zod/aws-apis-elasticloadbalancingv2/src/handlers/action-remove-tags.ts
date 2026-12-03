import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ResourceArns: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceArnSchema),
      ),
      TagKeys: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeySchema),
      ),
      Action: z.literal('RemoveTags'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
