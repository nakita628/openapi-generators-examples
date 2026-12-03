import { os } from '@orpc/server'
import * as z from 'zod'
import { TargetDescriptionSchema } from '../components'

export const getActionDescribeTargetHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTargetHealth',
    description: 'Describes the health of the specified targets or all of your targets.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TargetGroupArn: z.string(),
      Targets: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TargetDescriptionSchema),
        )
        .exactOptional(),
      Action: z.literal('DescribeTargetHealth'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDescribeTargetHealth = os
  .route({
    method: 'POST',
    path: '/#Action=DescribeTargetHealth',
    description: 'Describes the health of the specified targets or all of your targets.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DescribeTargetHealth'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
