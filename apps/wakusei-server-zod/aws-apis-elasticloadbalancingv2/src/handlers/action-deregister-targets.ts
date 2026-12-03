import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      TargetGroupArn: z.string(),
      Targets: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TargetDescriptionSchema),
      ),
      Action: z.literal('DeregisterTargets'),
      Version: z.literal('2015-12-01'),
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
  .input(z.object({ Action: z.literal('DeregisterTargets'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
