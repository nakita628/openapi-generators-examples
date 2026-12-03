import { os } from '@orpc/server'
import { type } from 'arktype'
import { TargetDescriptionSchema } from '../components'

export const getActionDeregisterTargets = os
  .route({
    method: 'GET',
    path: '/#Action=DeregisterTargets',
    description:
      'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
    successDescription: 'Success',
  })
  .input(
    type({
      TargetGroupArn: type('string'),
      Targets: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TargetDescriptionSchema).array(),
      ),
      Action: type("'DeregisterTargets'"),
      Version: type("'2015-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeregisterTargets = os
  .route({
    method: 'POST',
    path: '/#Action=DeregisterTargets',
    description:
      'Deregisters the specified targets from the specified target group. After the targets are deregistered, they no longer receive traffic from the load balancer.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'DeregisterTargets'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
