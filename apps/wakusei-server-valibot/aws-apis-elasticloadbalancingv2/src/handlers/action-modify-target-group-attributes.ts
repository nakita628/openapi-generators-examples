import { os } from '@orpc/server'
import * as v from 'valibot'
import { TargetGroupAttributeSchema } from '../components'

export const getActionModifyTargetGroupAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTargetGroupAttributes',
    description: 'Modifies the specified attributes of the specified target group.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      TargetGroupArn: v.string(),
      Attributes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TargetGroupAttributeSchema),
      ),
      Action: v.literal('ModifyTargetGroupAttributes'),
      Version: v.literal('2015-12-01'),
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
    v.object({
      Action: v.literal('ModifyTargetGroupAttributes'),
      Version: v.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
