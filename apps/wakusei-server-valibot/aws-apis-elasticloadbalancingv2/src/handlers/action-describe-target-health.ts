import { os } from '@orpc/server'
import * as v from 'valibot'
import { TargetDescriptionSchema } from '../components'

export const getActionDescribeTargetHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTargetHealth',
    description: 'Describes the health of the specified targets or all of your targets.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TargetGroupArn: v.string(),
      Targets: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(TargetDescriptionSchema),
        ),
      ),
      Action: v.literal('DescribeTargetHealth'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('DescribeTargetHealth'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
