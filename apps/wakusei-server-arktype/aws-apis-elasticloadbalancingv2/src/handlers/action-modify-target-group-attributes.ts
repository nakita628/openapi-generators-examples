import { os } from '@orpc/server'
import { type } from 'arktype'
import { TargetGroupAttributeSchema } from '../components'

export const getActionModifyTargetGroupAttributes = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyTargetGroupAttributes',
    description: 'Modifies the specified attributes of the specified target group.',
    successDescription: 'Success',
  })
  .input(
    type({
      TargetGroupArn: type('string'),
      Attributes: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetGroupAttributeSchema).array(),
      ),
      Action: type("'ModifyTargetGroupAttributes'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'ModifyTargetGroupAttributes'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
