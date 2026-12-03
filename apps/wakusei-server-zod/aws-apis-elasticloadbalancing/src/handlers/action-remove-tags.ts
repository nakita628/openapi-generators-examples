import { os } from '@orpc/server'
import * as z from 'zod'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

export const getActionRemoveTags = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTags',
    description: 'Removes one or more tags from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccessPointNameSchema),
      ),
      Tags: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TagKeyOnlySchema).min(1),
      ),
      Action: z.literal('RemoveTags'),
      Version: z.literal('2012-06-01'),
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
  .input(z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
