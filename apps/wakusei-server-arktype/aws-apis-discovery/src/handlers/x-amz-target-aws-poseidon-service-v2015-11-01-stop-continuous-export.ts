import { os } from '@orpc/server'
import {
  StopContinuousExportRequestSchema,
  StopContinuousExportResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101StopContinuousExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StopContinuousExport',
    description: "Stop the continuous flow of agent's discovered data into Amazon Athena.",
    successDescription: 'Success',
  })
  .input(StopContinuousExportRequestSchema)
  .output(StopContinuousExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
