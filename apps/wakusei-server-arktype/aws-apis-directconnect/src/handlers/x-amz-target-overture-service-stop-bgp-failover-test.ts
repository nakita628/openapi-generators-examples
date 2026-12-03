import { os } from '@orpc/server'
import { StopBgpFailoverTestRequestSchema, StopBgpFailoverTestResponseSchema } from '../components'

export const postXAmzTargetOvertureServiceStopBgpFailoverTest = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.StopBgpFailoverTest',
    description: 'Stops the virtual interface failover test.',
    successDescription: 'Success',
  })
  .input(StopBgpFailoverTestRequestSchema)
  .output(StopBgpFailoverTestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
