import { initTRPC } from '@trpc/server'
import { XAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesRouter } from './x-amz-target-compute-optimizer-service-delete-recommendation-preferences'
import { XAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsRouter } from './x-amz-target-compute-optimizer-service-describe-recommendation-export-jobs'
import { XAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsRouter } from './x-amz-target-compute-optimizer-service-export-auto-scaling-group-recommendations'
import { XAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsRouter } from './x-amz-target-compute-optimizer-service-export-ebs-volume-recommendations'
import { XAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsRouter } from './x-amz-target-compute-optimizer-service-export-ec2-instance-recommendations'
import { XAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsRouter } from './x-amz-target-compute-optimizer-service-export-ecs-service-recommendations'
import { XAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsRouter } from './x-amz-target-compute-optimizer-service-export-lambda-function-recommendations'
import { XAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsRouter } from './x-amz-target-compute-optimizer-service-get-auto-scaling-group-recommendations'
import { XAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsRouter } from './x-amz-target-compute-optimizer-service-get-ebs-volume-recommendations'
import { XAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsRouter } from './x-amz-target-compute-optimizer-service-get-ec2-instance-recommendations'
import { XAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsRouter } from './x-amz-target-compute-optimizer-service-get-ec2-recommendation-projected-metrics'
import { XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsRouter } from './x-amz-target-compute-optimizer-service-get-ecs-service-recommendation-projected-metrics'
import { XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsRouter } from './x-amz-target-compute-optimizer-service-get-ecs-service-recommendations'
import { XAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesRouter } from './x-amz-target-compute-optimizer-service-get-effective-recommendation-preferences'
import { XAmzTargetComputeOptimizerServiceGetEnrollmentStatusRouter } from './x-amz-target-compute-optimizer-service-get-enrollment-status'
import { XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationRouter } from './x-amz-target-compute-optimizer-service-get-enrollment-statuses-for-organization'
import { XAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsRouter } from './x-amz-target-compute-optimizer-service-get-lambda-function-recommendations'
import { XAmzTargetComputeOptimizerServiceGetRecommendationPreferencesRouter } from './x-amz-target-compute-optimizer-service-get-recommendation-preferences'
import { XAmzTargetComputeOptimizerServiceGetRecommendationSummariesRouter } from './x-amz-target-compute-optimizer-service-get-recommendation-summaries'
import { XAmzTargetComputeOptimizerServicePutRecommendationPreferencesRouter } from './x-amz-target-compute-optimizer-service-put-recommendation-preferences'
import { XAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusRouter } from './x-amz-target-compute-optimizer-service-update-enrollment-status'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences:
    XAmzTargetComputeOptimizerServiceDeleteRecommendationPreferencesRouter,
  XAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs:
    XAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobsRouter,
  XAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations:
    XAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations:
    XAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations:
    XAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceExportECSServiceRecommendations:
    XAmzTargetComputeOptimizerServiceExportECSServiceRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations:
    XAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations:
    XAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations:
    XAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations:
    XAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics:
    XAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetricsRouter,
  XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics:
    XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetricsRouter,
  XAmzTargetComputeOptimizerServiceGetECSServiceRecommendations:
    XAmzTargetComputeOptimizerServiceGetECSServiceRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences:
    XAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferencesRouter,
  XAmzTargetComputeOptimizerServiceGetEnrollmentStatus:
    XAmzTargetComputeOptimizerServiceGetEnrollmentStatusRouter,
  XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization:
    XAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationRouter,
  XAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations:
    XAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendationsRouter,
  XAmzTargetComputeOptimizerServiceGetRecommendationPreferences:
    XAmzTargetComputeOptimizerServiceGetRecommendationPreferencesRouter,
  XAmzTargetComputeOptimizerServiceGetRecommendationSummaries:
    XAmzTargetComputeOptimizerServiceGetRecommendationSummariesRouter,
  XAmzTargetComputeOptimizerServicePutRecommendationPreferences:
    XAmzTargetComputeOptimizerServicePutRecommendationPreferencesRouter,
  XAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus:
    XAmzTargetComputeOptimizerServiceUpdateEnrollmentStatusRouter,
})
