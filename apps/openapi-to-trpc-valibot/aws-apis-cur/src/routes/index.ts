import { initTRPC } from '@trpc/server'
import { XAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionRouter } from './x-amz-target-aws-origami-service-gateway-service-delete-report-definition'
import { XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter } from './x-amz-target-aws-origami-service-gateway-service-describe-report-definitions'
import { XAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionRouter } from './x-amz-target-aws-origami-service-gateway-service-modify-report-definition'
import { XAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionRouter } from './x-amz-target-aws-origami-service-gateway-service-put-report-definition'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinition:
    XAmzTargetAWSOrigamiServiceGatewayServiceDeleteReportDefinitionRouter,
  XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitions:
    XAmzTargetAWSOrigamiServiceGatewayServiceDescribeReportDefinitionsRouter,
  XAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinition:
    XAmzTargetAWSOrigamiServiceGatewayServiceModifyReportDefinitionRouter,
  XAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinition:
    XAmzTargetAWSOrigamiServiceGatewayServicePutReportDefinitionRouter,
})
