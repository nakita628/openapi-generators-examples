import { os } from '@orpc/server'
import * as v from 'valibot'
import { AccessPointNameSchema } from '../components'

export const getActionDescribeTags = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTags',
    description: 'Describes the tags associated with the specified load balancers.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      LoadBalancerNames: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(AccessPointNameSchema),
        v.minLength(1),
        v.maxLength(20),
      ),
      Action: v.literal('DescribeTags'),
      Version: v.literal('2012-06-01'),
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
  .input(v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
