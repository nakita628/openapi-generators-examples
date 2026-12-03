import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccessPointNameSchema, TagKeyOnlySchema } from '../components'

export const getActionRemoveTags = os
  .route({
    method: 'GET',
    path: '/#Action=RemoveTags',
    description: 'Removes one or more tags from the specified load balancer.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccessPointNameSchema),
      ),
      Tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TagKeyOnlySchema),
        v.minLength(1),
      ),
      Action: v.literal('RemoveTags'),
      Version: v.literal('2012-06-01'),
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
  .input(v.object({ Action: v.literal('RemoveTags'), Version: v.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
