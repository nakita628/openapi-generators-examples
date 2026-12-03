import { os } from '@orpc/server'
import {
  ModifyReportDefinitionRequestSchema,
  ModifyReportDefinitionResponseSchema,
} from '../components'

export const postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
    description: 'Allows you to programatically update your report preferences.',
    successDescription: 'Success',
  })
  .input(ModifyReportDefinitionRequestSchema)
  .output(ModifyReportDefinitionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
