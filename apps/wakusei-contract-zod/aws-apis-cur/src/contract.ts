import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  DeleteReportDefinitionRequestSchema,
  DeleteReportDefinitionResponseSchema,
  DescribeReportDefinitionsResponseSchema,
  ModifyReportDefinitionRequestSchema,
  ModifyReportDefinitionResponseSchema,
  PutReportDefinitionRequestSchema,
  PutReportDefinitionResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DeleteReportDefinition',
      description: 'Deletes the specified report.',
      successDescription: 'Success',
    })
    .input(DeleteReportDefinitionRequestSchema)
    .output(DeleteReportDefinitionResponseSchema),
  postXAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.DescribeReportDefinitions',
      description: 'Lists the AWS Cost and Usage reports available to this account.',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeReportDefinitionsResponseSchema),
  postXAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.ModifyReportDefinition',
      description: 'Allows you to programatically update your report preferences.',
      successDescription: 'Success',
    })
    .input(ModifyReportDefinitionRequestSchema)
    .output(ModifyReportDefinitionResponseSchema),
  postXAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AWSOrigamiServiceGatewayService.PutReportDefinition',
      description: 'Creates a new report using the description that you provide.',
      successDescription: 'Success',
    })
    .input(PutReportDefinitionRequestSchema)
    .output(PutReportDefinitionResponseSchema),
}
