import { os } from '@orpc/server'
import { DeleteLagRequestSchema, LagSchema } from '../components'

export const postXAmzTargetOvertureServiceDeleteLag = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DeleteLag',
    description:
      'Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active virtual interfaces or hosted connections.',
    successDescription: 'Success',
  })
  .input(DeleteLagRequestSchema)
  .output(LagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
