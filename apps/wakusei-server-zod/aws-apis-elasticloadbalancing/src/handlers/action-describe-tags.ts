import { os } from '@orpc/server'
import * as z from 'zod'
import { AccessPointNameSchema } from '../components'

export const getActionDescribeTags = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTags',
    description: 'Describes the tags associated with the specified load balancers.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      LoadBalancerNames: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(AccessPointNameSchema).min(1).max(20),
      ),
      Action: z.literal('DescribeTags'),
      Version: z.literal('2012-06-01'),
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
  .input(z.object({ Action: z.literal('DescribeTags'), Version: z.literal('2012-06-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
