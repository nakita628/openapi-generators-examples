import { os } from '@orpc/server'
import {
  DeleteReportDefinitionRequestSchema,
  DeleteReportDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
    description: 'Deletes the specified report.',
    successDescription: 'Success',
  })
  .input(DeleteReportDefinitionRequestSchema)
  .output(DeleteReportDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
