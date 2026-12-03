import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      ResourceArns: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ResourceArnSchema),
      ),
      Action: z.literal('DescribeTags'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('DescribeTags'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
