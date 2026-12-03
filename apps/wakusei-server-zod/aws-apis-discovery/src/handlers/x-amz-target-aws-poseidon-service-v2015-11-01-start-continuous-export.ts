import { os } from '@orpc/server'
import {
  StartContinuousExportRequestSchema,
  StartContinuousExportResponseSchema,
} from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101StartContinuousExport = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.StartContinuousExport',
    description: "Start the continuous flow of agent's discovered data into Amazon Athena.",
    successDescription: 'Success',
  })
  .input(StartContinuousExportRequestSchema)
  .output(StartContinuousExportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
