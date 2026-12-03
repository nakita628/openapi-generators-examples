import { os } from '@orpc/server'
import * as z from 'zod'
import { TargetGroupAttributeSchema } from '../components'

export const getActionModifyTargetGroupAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTargetGroupAttributes',
    description: 'Modifies the specified attributes of the specified target group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TargetGroupArn: z.string(),
      Attributes: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TargetGroupAttributeSchema),
      ),
      Action: z.literal('ModifyTargetGroupAttributes'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyTargetGroupAttributes = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyTargetGroupAttributes',
    description: 'Modifies the specified attributes of the specified target group.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('ModifyTargetGroupAttributes'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
