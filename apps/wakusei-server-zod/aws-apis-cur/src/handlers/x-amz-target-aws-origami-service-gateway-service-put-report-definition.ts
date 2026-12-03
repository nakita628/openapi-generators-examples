import { os } from '@orpc/server'
import { PutReportDefinitionRequestSchema, PutReportDefinitionResponseSchema } from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
    description: 'Creates a new report using the description that you provide.',
    successDescription: 'Success',
  })
  .input(PutReportDefinitionRequestSchema)
  .output(PutReportDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
