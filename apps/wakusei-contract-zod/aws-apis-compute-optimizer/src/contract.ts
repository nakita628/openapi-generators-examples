import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccountIdsSchema,
  DeleteRecommendationPreferencesRequestSchema,
  DeleteRecommendationPreferencesResponseSchema,
  DescribeRecommendationExportJobsResponseSchema,
  EnrollmentFiltersSchema,
  ExportAutoScalingGroupRecommendationsRequestSchema,
  ExportAutoScalingGroupRecommendationsResponseSchema,
  ExportEBSVolumeRecommendationsRequestSchema,
  ExportEBSVolumeRecommendationsResponseSchema,
  ExportEC2InstanceRecommendationsRequestSchema,
  ExportEC2InstanceRecommendationsResponseSchema,
  ExportECSServiceRecommendationsRequestSchema,
  ExportECSServiceRecommendationsResponseSchema,
  ExportLambdaFunctionRecommendationsRequestSchema,
  ExportLambdaFunctionRecommendationsResponseSchema,
  FunctionArnsSchema,
  GetAutoScalingGroupRecommendationsRequestSchema,
  GetAutoScalingGroupRecommendationsResponseSchema,
  GetEBSVolumeRecommendationsRequestSchema,
  GetEBSVolumeRecommendationsResponseSchema,
  GetEC2InstanceRecommendationsRequestSchema,
  GetEC2InstanceRecommendationsResponseSchema,
  GetEC2RecommendationProjectedMetricsRequestSchema,
  GetEC2RecommendationProjectedMetricsResponseSchema,
  GetECSServiceRecommendationProjectedMetricsRequestSchema,
  GetECSServiceRecommendationProjectedMetricsResponseSchema,
  GetECSServiceRecommendationsRequestSchema,
  GetECSServiceRecommendationsResponseSchema,
  GetEffectiveRecommendationPreferencesRequestSchema,
  GetEffectiveRecommendationPreferencesResponseSchema,
  GetEnrollmentStatusRequestSchema,
  GetEnrollmentStatusResponseSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
  GetLambdaFunctionRecommendationsResponseSchema,
  GetRecommendationPreferencesResponseSchema,
  GetRecommendationSummariesResponseSchema,
  JobFiltersSchema,
  JobIdsSchema,
  LambdaFunctionRecommendationFiltersSchema,
  PutRecommendationPreferencesRequestSchema,
  PutRecommendationPreferencesResponseSchema,
  ResourceTypeSchema,
  ScopeSchema,
  UpdateEnrollmentStatusRequestSchema,
  UpdateEnrollmentStatusResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetComputeOptimizerServiceDeleteRecommendationPreferences: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.DeleteRecommendationPreferences',
      description:
        '<p>Deletes a recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(DeleteRecommendationPreferencesRequestSchema)
    .output(DeleteRecommendationPreferencesResponseSchema),
  postXAmzTargetComputeOptimizerServiceDescribeRecommendationExportJobs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.DescribeRecommendationExportJobs',
      description:
        '<p>Describes recommendation export jobs created in the last seven days.</p> <p>Use the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions to request an export of your recommendations. Then use the <a>DescribeRecommendationExportJobs</a> action to view your export jobs.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        jobIds: z
          .intersection(
            JobIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The identification numbers of the export jobs to return.</p> <p>An export job ID is returned when you create an export using the <a>ExportAutoScalingGroupRecommendations</a> or <a>ExportEC2InstanceRecommendations</a> actions.</p> <p>All export jobs created in the last seven days are returned if this parameter is omitted.</p>',
              }),
          )
          .exactOptional(),
        filters: z
          .intersection(
            JobFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects to specify a filter that returns a more specific list of export jobs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRecommendationExportJobsResponseSchema),
  postXAmzTargetComputeOptimizerServiceExportAutoScalingGroupRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.ExportAutoScalingGroupRecommendations',
      description:
        '<p>Exports optimization recommendations for Auto Scaling groups.</p> <p>Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can have only one Auto Scaling group export job in progress per Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(ExportAutoScalingGroupRecommendationsRequestSchema)
    .output(ExportAutoScalingGroupRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceExportEBSVolumeRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.ExportEBSVolumeRecommendations',
      description:
        '<p>Exports optimization recommendations for Amazon EBS volumes.</p> <p>Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can have only one Amazon EBS volume export job in progress per Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(ExportEBSVolumeRecommendationsRequestSchema)
    .output(ExportEBSVolumeRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceExportEC2InstanceRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.ExportEC2InstanceRecommendations',
      description:
        '<p>Exports optimization recommendations for Amazon EC2 instances.</p> <p>Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can have only one Amazon EC2 instance export job in progress per Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(ExportEC2InstanceRecommendationsRequestSchema)
    .output(ExportEC2InstanceRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceExportECSServiceRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.ExportECSServiceRecommendations',
      description:
        '<p> Exports optimization recommendations for Amazon ECS services on Fargate. </p> <p>Recommendations are exported in a CSV file, and its metadata in a JSON file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can only have one Amazon ECS service export job in progress per Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(ExportECSServiceRecommendationsRequestSchema)
    .output(ExportECSServiceRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceExportLambdaFunctionRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.ExportLambdaFunctionRecommendations',
      description:
        '<p>Exports optimization recommendations for Lambda functions.</p> <p>Recommendations are exported in a comma-separated values (.csv) file, and its metadata in a JavaScript Object Notation (JSON) (.json) file, to an existing Amazon Simple Storage Service (Amazon S3) bucket that you specify. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/exporting-recommendations.html">Exporting Recommendations</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>You can have only one Lambda function export job in progress per Amazon Web Services Region.</p>',
      successDescription: 'Success',
    })
    .input(ExportLambdaFunctionRecommendationsRequestSchema)
    .output(ExportLambdaFunctionRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetAutoScalingGroupRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetAutoScalingGroupRecommendations',
      description:
        '<p>Returns Auto Scaling group recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EC2 Auto Scaling groups that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetAutoScalingGroupRecommendationsRequestSchema)
    .output(GetAutoScalingGroupRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEBSVolumeRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEBSVolumeRecommendations',
      description:
        '<p>Returns Amazon Elastic Block Store (Amazon EBS) volume recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon EBS volumes that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetEBSVolumeRecommendationsRequestSchema)
    .output(GetEBSVolumeRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEC2InstanceRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEC2InstanceRecommendations',
      description:
        '<p>Returns Amazon EC2 instance recommendations.</p> <p>Compute Optimizer generates recommendations for Amazon Elastic Compute Cloud (Amazon EC2) instances that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(GetEC2InstanceRecommendationsRequestSchema)
    .output(GetEC2InstanceRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEC2RecommendationProjectedMetrics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEC2RecommendationProjectedMetrics',
      description:
        '<p>Returns the projected utilization metrics of Amazon EC2 instance recommendations.</p> <note> <p>The <code>Cpu</code> and <code>Memory</code> metrics are the only projected utilization metrics returned when you run this action. Additionally, the <code>Memory</code> metric is returned only for resources that have the unified CloudWatch agent installed on them. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/metrics.html#cw-agent">Enabling Memory Utilization with the CloudWatch Agent</a>.</p> </note>',
      successDescription: 'Success',
    })
    .input(GetEC2RecommendationProjectedMetricsRequestSchema)
    .output(GetEC2RecommendationProjectedMetricsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendationProjectedMetrics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendationProjectedMetrics',
      description: ' Returns the projected metrics of Amazon ECS service recommendations. ',
      successDescription: 'Success',
    })
    .input(GetECSServiceRecommendationProjectedMetricsRequestSchema)
    .output(GetECSServiceRecommendationProjectedMetricsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetECSServiceRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetECSServiceRecommendations',
      description:
        '<p> Returns Amazon ECS service recommendations. </p> <p> Compute Optimizer generates recommendations for Amazon ECS services on Fargate that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(GetECSServiceRecommendationsRequestSchema)
    .output(GetECSServiceRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEffectiveRecommendationPreferences: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEffectiveRecommendationPreferences',
      description:
        '<p>Returns the recommendation preferences that are in effect for a given resource, such as enhanced infrastructure metrics. Considers all applicable preferences that you might have set at the resource, account, and organization level.</p> <p>When you create a recommendation preference, you can set its status to <code>Active</code> or <code>Inactive</code>. Use this action to view the recommendation preferences that are in effect, or <code>Active</code>.</p>',
      successDescription: 'Success',
    })
    .input(GetEffectiveRecommendationPreferencesRequestSchema)
    .output(GetEffectiveRecommendationPreferencesResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEnrollmentStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatus',
      description:
        '<p>Returns the enrollment (opt in) status of an account to the Compute Optimizer service.</p> <p>If the account is the management account of an organization, this action also confirms the enrollment status of member accounts of the organization. Use the <a>GetEnrollmentStatusesForOrganization</a> action to get detailed information about the enrollment status of member accounts of an organization.</p>',
      successDescription: 'Success',
    })
    .input(GetEnrollmentStatusRequestSchema)
    .output(GetEnrollmentStatusResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganization: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
      description:
        '<p>Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account.</p> <p>To get the enrollment status of standalone accounts, use the <a>GetEnrollmentStatus</a> action.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        filters: z
          .intersection(
            EnrollmentFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects to specify a filter that returns a more specific list of account enrollment statuses.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetEnrollmentStatusesForOrganizationResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetLambdaFunctionRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetLambdaFunctionRecommendations',
      description:
        '<p>Returns Lambda function recommendations.</p> <p>Compute Optimizer generates recommendations for functions that meet a specific set of requirements. For more information, see the <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/requirements.html">Supported resources and requirements</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        functionArns: z
          .intersection(
            FunctionArnsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The Amazon Resource Name (ARN) of the functions for which to return recommendations.</p> <p>You can specify a qualified or unqualified ARN. If you specify an unqualified ARN without a function version suffix, Compute Optimizer will return recommendations for the latest (<code>$LATEST</code>) version of the function. If you specify a qualified ARN with a version suffix, Compute Optimizer will return recommendations for the specified function version. For more information about using function versions, see <a href="https://docs.aws.amazon.com/lambda/latest/dg/configuration-versions.html#versioning-versions-using">Using versions</a> in the <i>Lambda Developer Guide</i>.</p>',
              }),
          )
          .exactOptional(),
        accountIds: z
          .intersection(
            AccountIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the Amazon Web Services account for which to return function recommendations.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return function recommendations.</p> <p>Only one account ID can be specified per request.</p>',
              }),
          )
          .exactOptional(),
        filters: z
          .intersection(
            LambdaFunctionRecommendationFiltersSchema,
            z
              .any()
              .meta({
                description:
                  'An array of objects to specify a filter that returns a more specific list of function recommendations.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetLambdaFunctionRecommendationsResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetRecommendationPreferences: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationPreferences',
      description:
        '<p>Returns existing recommendation preferences, such as enhanced infrastructure metrics.</p> <p>Use the <code>scope</code> parameter to specify which preferences to return. You can specify to return preferences for an organization, a specific account ID, or a specific EC2 instance or Auto Scaling group Amazon Resource Name (ARN).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        resourceType: z.intersection(
          ResourceTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The target resource type of the recommendation preference for which to return preferences.</p> <p>The <code>Ec2Instance</code> option encompasses standalone instances and instances that are part of Auto Scaling groups. The <code>AutoScalingGroup</code> option encompasses only instances that are part of an Auto Scaling group.</p> <note> <p>The valid values for this parameter are <code>Ec2Instance</code> and <code>AutoScalingGroup</code>.</p> </note>',
            }),
        ),
        scope: z
          .intersection(
            ScopeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>An object that describes the scope of the recommendation preference to return.</p> <p>You can return recommendation preferences that are created at the organization level (for management accounts of an organization only), account level, and resource level. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetRecommendationPreferencesResponseSchema),
  postXAmzTargetComputeOptimizerServiceGetRecommendationSummaries: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.GetRecommendationSummaries',
      description:
        '<p>Returns the optimization findings for an account.</p> <p>It returns the number of:</p> <ul> <li> <p>Amazon EC2 instances in an account that are <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code>.</p> </li> <li> <p>Auto Scaling groups in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Amazon EBS volumes in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Lambda functions in an account that are <code>NotOptimized</code>, or <code>Optimized</code>.</p> </li> <li> <p>Amazon ECS services in an account that are <code>Underprovisioned</code>, <code>Overprovisioned</code>, or <code>Optimized</code>.</p> </li> </ul>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        maxResults: z.string().exactOptional(),
        nextToken: z.string().exactOptional(),
        accountIds: z
          .intersection(
            AccountIdsSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The ID of the Amazon Web Services account for which to return recommendation summaries.</p> <p>If your account is the management account of an organization, use this parameter to specify the member account for which you want to return recommendation summaries.</p> <p>Only one account ID can be specified per request.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(GetRecommendationSummariesResponseSchema),
  postXAmzTargetComputeOptimizerServicePutRecommendationPreferences: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.PutRecommendationPreferences',
      description:
        '<p>Creates a new recommendation preference or updates an existing recommendation preference, such as enhanced infrastructure metrics.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/enhanced-infrastructure-metrics.html">Activating enhanced infrastructure metrics</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(PutRecommendationPreferencesRequestSchema)
    .output(PutRecommendationPreferencesResponseSchema),
  postXAmzTargetComputeOptimizerServiceUpdateEnrollmentStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ComputeOptimizerService.UpdateEnrollmentStatus',
      description:
        '<p>Updates the enrollment (opt in and opt out) status of an account to the Compute Optimizer service.</p> <p>If the account is a management account of an organization, this action can also be used to enroll member accounts of the organization.</p> <p>You must have the appropriate permissions to opt in to Compute Optimizer, to view its recommendations, and to opt out. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/security-iam.html">Controlling access with Amazon Web Services Identity and Access Management</a> in the <i>Compute Optimizer User Guide</i>.</p> <p>When you opt in, Compute Optimizer automatically creates a service-linked role in your account to access its data. For more information, see <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/using-service-linked-roles.html">Using Service-Linked Roles for Compute Optimizer</a> in the <i>Compute Optimizer User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateEnrollmentStatusRequestSchema)
    .output(UpdateEnrollmentStatusResponseSchema),
}
