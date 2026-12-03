import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      TargetGroupArn: v.string(),
      Targets: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TargetDescriptionSchema),
      ),
      Action: v.literal('DeregisterTargets'),
      Version: v.literal('2015-12-01'),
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
  .input(v.object({ Action: v.literal('DeregisterTargets'), Version: v.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
