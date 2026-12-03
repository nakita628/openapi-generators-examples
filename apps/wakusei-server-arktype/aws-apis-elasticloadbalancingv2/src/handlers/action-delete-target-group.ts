import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionDeleteTargetGroup = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteTargetGroup',
    description:
      '<p>Deletes the specified target group.</p> <p>You can delete a target group if it is not referenced by any actions. Deleting a target group also deletes any associated health checks. Deleting a target group does not affect its registered targets. For example, any EC2 instances continue to run until you stop or terminate them.</p>',
    successDescription: 'Success',
  })
  .input(
    type({
      TargetGroupArn: type('string'),
      Action: type("'DeleteTargetGroup'"),
      Version: type("'2015-12-01'"),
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
  .input(type({ Action: type("'DeleteTargetGroup'"), Version: type("'2015-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
