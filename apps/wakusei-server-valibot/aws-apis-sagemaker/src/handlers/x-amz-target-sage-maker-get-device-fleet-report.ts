import { os } from '@orpc/server'
import {
  GetDeviceFleetReportRequestSchema,
  GetDeviceFleetReportResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerGetDeviceFleetReport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.GetDeviceFleetReport',
    description: 'Describes a fleet.',
    successDescription: 'Success',
  })
  .input(GetDeviceFleetReportRequestSchema)
  .output(GetDeviceFleetReportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
