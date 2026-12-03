import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteTargetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTargetGroup',
    description:
      '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      TargetGroupArn: z.string(),
      Action: z.literal('DeleteTargetGroup'),
      Version: z.literal('2015-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteTargetGroup = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteTargetGroup',
    description:
      '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteTargetGroup'), Version: z.literal('2015-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
