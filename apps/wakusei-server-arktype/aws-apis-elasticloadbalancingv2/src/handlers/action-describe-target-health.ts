import { os } from '@orpc/server'
import { type } from 'arktype'
import { TargetDescriptionSchema } from '../components'

export const getActionDescribeTargetHealth = os
  .route({
    method: 'GET',
    path: '/#Action=DescribeTargetHealth',
    description: 'Describes the health of the specified targets or all of your targets.',
    successDescription: 'Success',
  })
  .input(
    type({
      TargetGroupArn: type('string'),
      'Targets?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetDescriptionSchema).array(),
      ),
      Action: type("'DescribeTargetHealth'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'DescribeTargetHealth'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
