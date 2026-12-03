import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddTagsToOnPremisesInstancesInputSchema,
  ApplicationNameSchema,
  ApplicationRevisionSortBySchema,
  BatchGetApplicationRevisionsInputSchema,
  BatchGetApplicationRevisionsOutputSchema,
  BatchGetApplicationsInputSchema,
  BatchGetApplicationsOutputSchema,
  BatchGetDeploymentGroupsInputSchema,
  BatchGetDeploymentGroupsOutputSchema,
  BatchGetDeploymentInstancesInputSchema,
  BatchGetDeploymentInstancesOutputSchema,
  BatchGetDeploymentTargetsInputSchema,
  BatchGetDeploymentTargetsOutputSchema,
  BatchGetDeploymentsInputSchema,
  BatchGetDeploymentsOutputSchema,
  BatchGetOnPremisesInstancesInputSchema,
  BatchGetOnPremisesInstancesOutputSchema,
  ContinueDeploymentInputSchema,
  CreateApplicationInputSchema,
  CreateApplicationOutputSchema,
  CreateDeploymentConfigInputSchema,
  CreateDeploymentConfigOutputSchema,
  CreateDeploymentGroupInputSchema,
  CreateDeploymentGroupOutputSchema,
  CreateDeploymentInputSchema,
  CreateDeploymentOutputSchema,
  DeleteApplicationInputSchema,
  DeleteDeploymentConfigInputSchema,
  DeleteDeploymentGroupInputSchema,
  DeleteDeploymentGroupOutputSchema,
  DeleteGitHubAccountTokenInputSchema,
  DeleteGitHubAccountTokenOutputSchema,
  DeleteResourcesByExternalIdInputSchema,
  DeleteResourcesByExternalIdOutputSchema,
  DeploymentGroupNameSchema,
  DeploymentIdSchema,
  DeploymentStatusListSchema,
  DeregisterOnPremisesInstanceInputSchema,
  ExternalIdSchema,
  GetApplicationInputSchema,
  GetApplicationOutputSchema,
  GetApplicationRevisionInputSchema,
  GetApplicationRevisionOutputSchema,
  GetDeploymentConfigInputSchema,
  GetDeploymentConfigOutputSchema,
  GetDeploymentGroupInputSchema,
  GetDeploymentGroupOutputSchema,
  GetDeploymentInputSchema,
  GetDeploymentInstanceInputSchema,
  GetDeploymentInstanceOutputSchema,
  GetDeploymentOutputSchema,
  GetDeploymentTargetInputSchema,
  GetDeploymentTargetOutputSchema,
  GetOnPremisesInstanceInputSchema,
  GetOnPremisesInstanceOutputSchema,
  InstanceStatusListSchema,
  InstanceTypeListSchema,
  ListApplicationRevisionsOutputSchema,
  ListApplicationsOutputSchema,
  ListDeploymentConfigsOutputSchema,
  ListDeploymentGroupsOutputSchema,
  ListDeploymentInstancesOutputSchema,
  ListDeploymentTargetsInputSchema,
  ListDeploymentTargetsOutputSchema,
  ListDeploymentsOutputSchema,
  ListGitHubAccountTokenNamesInputSchema,
  ListGitHubAccountTokenNamesOutputSchema,
  ListOnPremisesInstancesInputSchema,
  ListOnPremisesInstancesOutputSchema,
  ListStateFilterActionSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  PutLifecycleEventHookExecutionStatusInputSchema,
  PutLifecycleEventHookExecutionStatusOutputSchema,
  RegisterApplicationRevisionInputSchema,
  RegisterOnPremisesInstanceInputSchema,
  RemoveTagsFromOnPremisesInstancesInputSchema,
  S3BucketSchema,
  S3KeySchema,
  SkipWaitTimeForInstanceTerminationInputSchema,
  SortOrderSchema,
  StopDeploymentInputSchema,
  StopDeploymentOutputSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TimeRangeSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
  UpdateApplicationInputSchema,
  UpdateDeploymentGroupInputSchema,
  UpdateDeploymentGroupOutputSchema,
} from './components'

export const contract = {
  postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.AddTagsToOnPremisesInstances',
      description: 'Adds tags to on-premises instances.',
      successDescription: 'Success',
    })
    .input(AddTagsToOnPremisesInstancesInputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplicationRevisions',
      description:
        'Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25.',
      successDescription: 'Success',
    })
    .input(BatchGetApplicationRevisionsInputSchema)
    .output(BatchGetApplicationRevisionsOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplications',
      description:
        'Gets information about one or more applications. The maximum number of applications that can be returned is 100.',
      successDescription: 'Success',
    })
    .input(BatchGetApplicationsInputSchema)
    .output(BatchGetApplicationsOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentGroups',
      description: 'Gets information about one or more deployment groups.',
      successDescription: 'Success',
    })
    .input(BatchGetDeploymentGroupsInputSchema)
    .output(BatchGetDeploymentGroupsOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentInstances',
      description:
        '<note> <p> This method works, but is deprecated. Use <code>BatchGetDeploymentTargets</code> instead. </p> </note> <p> Returns an array of one or more instances associated with a deployment. This method works with EC2/On-premises and Lambda compute platforms. The newer <code>BatchGetDeploymentTargets</code> works with all compute platforms. The maximum number of instances that can be returned is 25.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(BatchGetDeploymentInstancesInputSchema)
    .output(BatchGetDeploymentInstancesOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeploymentTargets',
      description:
        "<p> Returns an array of one or more targets associated with a deployment. This method works with all compute types and should be used instead of the deprecated <code>BatchGetDeploymentInstances</code>. The maximum number of targets that can be returned is 25.</p> <p> The type of targets returned depends on the deployment's compute platform or deployment method: </p> <ul> <li> <p> <b>EC2/On-premises</b>: Information about Amazon EC2 instance targets. </p> </li> <li> <p> <b>Lambda</b>: Information about Lambda functions targets. </p> </li> <li> <p> <b>Amazon ECS</b>: Information about Amazon ECS service targets. </p> </li> <li> <p> <b>CloudFormation</b>: Information about targets of blue/green deployments initiated by a CloudFormation stack update.</p> </li> </ul>",
      successDescription: 'Success',
    })
    .input(BatchGetDeploymentTargetsInputSchema)
    .output(BatchGetDeploymentTargetsOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetDeployments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeployments',
      description:
        'Gets information about one or more deployments. The maximum number of deployments that can be returned is 25.',
      successDescription: 'Success',
    })
    .input(BatchGetDeploymentsInputSchema)
    .output(BatchGetDeploymentsOutputSchema),
  postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
      description:
        'Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25.',
      successDescription: 'Success',
    })
    .input(BatchGetOnPremisesInstancesInputSchema)
    .output(BatchGetOnPremisesInstancesOutputSchema),
  postXAmzTargetCodeDeploy20141006ContinueDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ContinueDeployment',
      description:
        'For a blue/green deployment, starts the process of rerouting traffic from instances in the original environment to instances in the replacement environment without waiting for a specified wait time to elapse. (Traffic rerouting, which is achieved by registering instances in the replacement environment with the load balancer, can start as soon as all instances have a status of Ready.) ',
      successDescription: 'Success',
    })
    .input(ContinueDeploymentInputSchema),
  postXAmzTargetCodeDeploy20141006CreateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.CreateApplication',
      description: 'Creates an application.',
      successDescription: 'Success',
    })
    .input(CreateApplicationInputSchema)
    .output(CreateApplicationOutputSchema),
  postXAmzTargetCodeDeploy20141006CreateDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeployment',
      description: 'Deploys an application revision through the specified deployment group.',
      successDescription: 'Success',
    })
    .input(CreateDeploymentInputSchema)
    .output(CreateDeploymentOutputSchema),
  postXAmzTargetCodeDeploy20141006CreateDeploymentConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentConfig',
      description: ' Creates a deployment configuration. ',
      successDescription: 'Success',
    })
    .input(CreateDeploymentConfigInputSchema)
    .output(CreateDeploymentConfigOutputSchema),
  postXAmzTargetCodeDeploy20141006CreateDeploymentGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.CreateDeploymentGroup',
      description: 'Creates a deployment group to which application revisions are deployed.',
      successDescription: 'Success',
    })
    .input(CreateDeploymentGroupInputSchema)
    .output(CreateDeploymentGroupOutputSchema),
  postXAmzTargetCodeDeploy20141006DeleteApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteApplication',
      description: 'Deletes an application.',
      successDescription: 'Success',
    })
    .input(DeleteApplicationInputSchema),
  postXAmzTargetCodeDeploy20141006DeleteDeploymentConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentConfig',
      description:
        '<p>Deletes a deployment configuration.</p> <note> <p>A deployment configuration cannot be deleted if it is currently in use. Predefined configurations cannot be deleted.</p> </note>',
      successDescription: 'Success',
    })
    .input(DeleteDeploymentConfigInputSchema),
  postXAmzTargetCodeDeploy20141006DeleteDeploymentGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentGroup',
      description: 'Deletes a deployment group.',
      successDescription: 'Success',
    })
    .input(DeleteDeploymentGroupInputSchema)
    .output(DeleteDeploymentGroupOutputSchema),
  postXAmzTargetCodeDeploy20141006DeleteGitHubAccountToken: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken',
      description: 'Deletes a GitHub account connection.',
      successDescription: 'Success',
    })
    .input(DeleteGitHubAccountTokenInputSchema)
    .output(DeleteGitHubAccountTokenOutputSchema),
  postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalId: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
      description: 'Deletes resources linked to an external ID.',
      successDescription: 'Success',
    })
    .input(DeleteResourcesByExternalIdInputSchema)
    .output(DeleteResourcesByExternalIdOutputSchema),
  postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.DeregisterOnPremisesInstance',
      description: 'Deregisters an on-premises instance.',
      successDescription: 'Success',
    })
    .input(DeregisterOnPremisesInstanceInputSchema),
  postXAmzTargetCodeDeploy20141006GetApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetApplication',
      description: 'Gets information about an application.',
      successDescription: 'Success',
    })
    .input(GetApplicationInputSchema)
    .output(GetApplicationOutputSchema),
  postXAmzTargetCodeDeploy20141006GetApplicationRevision: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetApplicationRevision',
      description: 'Gets information about an application revision.',
      successDescription: 'Success',
    })
    .input(GetApplicationRevisionInputSchema)
    .output(GetApplicationRevisionOutputSchema),
  postXAmzTargetCodeDeploy20141006GetDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeployment',
      description:
        '<p>Gets information about a deployment.</p> <note> <p> The <code>content</code> property of the <code>appSpecContent</code> object in the returned revision is always null. Use <code>GetApplicationRevision</code> and the <code>sha256</code> property of the returned <code>appSpecContent</code> object to get the content of the deployment’s AppSpec file. </p> </note>',
      successDescription: 'Success',
    })
    .input(GetDeploymentInputSchema)
    .output(GetDeploymentOutputSchema),
  postXAmzTargetCodeDeploy20141006GetDeploymentConfig: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig',
      description: 'Gets information about a deployment configuration.',
      successDescription: 'Success',
    })
    .input(GetDeploymentConfigInputSchema)
    .output(GetDeploymentConfigOutputSchema),
  postXAmzTargetCodeDeploy20141006GetDeploymentGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentGroup',
      description: 'Gets information about a deployment group.',
      successDescription: 'Success',
    })
    .input(GetDeploymentGroupInputSchema)
    .output(GetDeploymentGroupOutputSchema),
  postXAmzTargetCodeDeploy20141006GetDeploymentInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentInstance',
      description: 'Gets information about an instance as part of a deployment.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(GetDeploymentInstanceInputSchema)
    .output(GetDeploymentInstanceOutputSchema),
  postXAmzTargetCodeDeploy20141006GetDeploymentTarget: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentTarget',
      description: ' Returns information about a deployment target. ',
      successDescription: 'Success',
    })
    .input(GetDeploymentTargetInputSchema)
    .output(GetDeploymentTargetOutputSchema),
  postXAmzTargetCodeDeploy20141006GetOnPremisesInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance',
      description: ' Gets information about an on-premises instance. ',
      successDescription: 'Success',
    })
    .input(GetOnPremisesInstanceInputSchema)
    .output(GetOnPremisesInstanceOutputSchema),
  postXAmzTargetCodeDeploy20141006ListApplicationRevisions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListApplicationRevisions',
      description: 'Lists information about revisions for an application.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z.intersection(
          ApplicationNameSchema,
          z
            .any()
            .meta({
              description:
                ' The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account. ',
            }),
        ),
        sortBy: z
          .intersection(
            ApplicationRevisionSortBySchema,
            z
              .any()
              .meta({
                description:
                  '<p>The column name to use to sort the list results:</p> <ul> <li> <p> <code>registerTime</code>: Sort by the time the revisions were registered with CodeDeploy.</p> </li> <li> <p> <code>firstUsedTime</code>: Sort by the time the revisions were first used in a deployment.</p> </li> <li> <p> <code>lastUsedTime</code>: Sort by the time the revisions were last used in a deployment.</p> </li> </ul> <p> If not specified or set to null, the results are returned in an arbitrary order. </p>',
              }),
          )
          .exactOptional(),
        sortOrder: z
          .intersection(
            SortOrderSchema,
            z
              .any()
              .meta({
                description:
                  '<p> The order in which to sort the list results: </p> <ul> <li> <p> <code>ascending</code>: ascending order.</p> </li> <li> <p> <code>descending</code>: descending order.</p> </li> </ul> <p>If not specified, the results are sorted in ascending order.</p> <p>If set to null, the results are sorted in an arbitrary order.</p>',
              }),
          )
          .exactOptional(),
        s3Bucket: z
          .intersection(
            S3BucketSchema,
            z
              .any()
              .meta({
                description:
                  "<p> An Amazon S3 bucket name to limit the search for revisions. </p> <p> If set to null, all of the user's buckets are searched. </p>",
              }),
          )
          .exactOptional(),
        s3KeyPrefix: z
          .intersection(
            S3KeySchema,
            z
              .any()
              .meta({
                description:
                  ' A key prefix for the set of Amazon S3 objects to limit the search for revisions. ',
              }),
          )
          .exactOptional(),
        deployed: z
          .intersection(
            ListStateFilterActionSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Whether to list revisions based on whether the revision is the target revision of a deployment group: </p> <ul> <li> <p> <code>include</code>: List revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>exclude</code>: Do not list revisions that are target revisions of a deployment group.</p> </li> <li> <p> <code>ignore</code>: List all revisions.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListApplicationRevisionsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListApplications: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListApplications',
      description:
        'Lists the applications registered with the IAM user or Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListApplicationsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListDeploymentConfigs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentConfigs',
      description:
        'Lists the deployment configurations with the IAM user or Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(z.object({ nextToken: z.string().exactOptional() }))
    .output(ListDeploymentConfigsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListDeploymentGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentGroups',
      description:
        'Lists the deployment groups for an application registered with the IAM user or Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z.intersection(
          ApplicationNameSchema,
          z
            .any()
            .meta({
              description:
                'The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.',
            }),
        ),
      }),
    )
    .output(ListDeploymentGroupsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListDeploymentInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentInstances',
      description:
        '<note> <p> The newer <code>BatchGetDeploymentTargets</code> should be used instead because it works with all compute types. <code>ListDeploymentInstances</code> throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. </p> </note> <p> Lists the instance for a deployment associated with the IAM user or Amazon Web Services account. </p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        deploymentId: z.intersection(
          DeploymentIdSchema,
          z.any().meta({ description: ' The unique ID of a deployment. ' }),
        ),
        instanceStatusFilter: z
          .intersection(
            InstanceStatusListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A subset of instances to list by status:</p> <ul> <li> <p> <code>Pending</code>: Include those instances with pending deployments.</p> </li> <li> <p> <code>InProgress</code>: Include those instances where deployments are still in progress.</p> </li> <li> <p> <code>Succeeded</code>: Include those instances with successful deployments.</p> </li> <li> <p> <code>Failed</code>: Include those instances with failed deployments.</p> </li> <li> <p> <code>Skipped</code>: Include those instances with skipped deployments.</p> </li> <li> <p> <code>Unknown</code>: Include those instances with deployments in an unknown state.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        instanceTypeFilter: z
          .intersection(
            InstanceTypeListSchema,
            z
              .any()
              .meta({
                description:
                  'The set of instances in a blue/green deployment, either those in the original environment ("BLUE") or those in the replacement environment ("GREEN"), for which you want to view instance information.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeploymentInstancesOutputSchema),
  postXAmzTargetCodeDeploy20141006ListDeploymentTargets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentTargets',
      description: ' Returns an array of target IDs that are associated a deployment. ',
      successDescription: 'Success',
    })
    .input(ListDeploymentTargetsInputSchema)
    .output(ListDeploymentTargetsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListDeployments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListDeployments',
      description:
        'Lists the deployments in a deployment group for an application registered with the IAM user or Amazon Web Services account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        applicationName: z
          .intersection(
            ApplicationNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of an CodeDeploy application associated with the IAM user or Amazon Web Services account.</p> <note> <p>If <code>applicationName</code> is specified, then <code>deploymentGroupName</code> must be specified. If it is not specified, then <code>deploymentGroupName</code> must not be specified. </p> </note>',
              }),
          )
          .exactOptional(),
        deploymentGroupName: z
          .intersection(
            DeploymentGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The name of a deployment group for the specified application.</p> <note> <p>If <code>deploymentGroupName</code> is specified, then <code>applicationName</code> must be specified. If it is not specified, then <code>applicationName</code> must not be specified. </p> </note>',
              }),
          )
          .exactOptional(),
        externalId: z
          .intersection(
            ExternalIdSchema,
            z
              .any()
              .meta({
                description:
                  'The unique ID of an external resource for returning deployments linked to the external resource.',
              }),
          )
          .exactOptional(),
        includeOnlyStatuses: z
          .intersection(
            DeploymentStatusListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>A subset of deployments to list by status:</p> <ul> <li> <p> <code>Created</code>: Include created deployments in the resulting list.</p> </li> <li> <p> <code>Queued</code>: Include queued deployments in the resulting list.</p> </li> <li> <p> <code>In Progress</code>: Include in-progress deployments in the resulting list.</p> </li> <li> <p> <code>Succeeded</code>: Include successful deployments in the resulting list.</p> </li> <li> <p> <code>Failed</code>: Include failed deployments in the resulting list.</p> </li> <li> <p> <code>Stopped</code>: Include stopped deployments in the resulting list.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        createTimeRange: z
          .intersection(
            TimeRangeSchema,
            z
              .any()
              .meta({
                description:
                  'A time range (start and end) for returning a subset of the list of deployments.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDeploymentsOutputSchema),
  postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNames: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
      description: 'Lists the names of stored connections to GitHub accounts.',
      successDescription: 'Success',
    })
    .input(ListGitHubAccountTokenNamesInputSchema)
    .output(ListGitHubAccountTokenNamesOutputSchema),
  postXAmzTargetCodeDeploy20141006ListOnPremisesInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
      description:
        '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
      successDescription: 'Success',
    })
    .input(ListOnPremisesInstancesInputSchema)
    .output(ListOnPremisesInstancesOutputSchema),
  postXAmzTargetCodeDeploy20141006ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.ListTagsForResource',
      description:
        ' Returns a list of tags for the resource identified by a specified Amazon Resource Name (ARN). Tags are used to organize and categorize your CodeDeploy resources. ',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceInputSchema)
    .output(ListTagsForResourceOutputSchema),
  postXAmzTargetCodeDeploy20141006PutLifecycleEventHookExecutionStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.PutLifecycleEventHookExecutionStatus',
      description:
        ' Sets the result of a Lambda validation function. The function validates lifecycle hooks during a deployment that uses the Lambda or Amazon ECS compute platform. For Lambda deployments, the available lifecycle hooks are <code>BeforeAllowTraffic</code> and <code>AfterAllowTraffic</code>. For Amazon ECS deployments, the available lifecycle hooks are <code>BeforeInstall</code>, <code>AfterInstall</code>, <code>AfterAllowTestTraffic</code>, <code>BeforeAllowTraffic</code>, and <code>AfterAllowTraffic</code>. Lambda validation functions return <code>Succeeded</code> or <code>Failed</code>. For more information, see <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-lambda">AppSpec \'hooks\' Section for an Lambda Deployment </a> and <a href="https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-appspec-file-structure-hooks.html#appspec-hooks-ecs">AppSpec \'hooks\' Section for an Amazon ECS Deployment</a>.',
      successDescription: 'Success',
    })
    .input(PutLifecycleEventHookExecutionStatusInputSchema)
    .output(PutLifecycleEventHookExecutionStatusOutputSchema),
  postXAmzTargetCodeDeploy20141006RegisterApplicationRevision: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.RegisterApplicationRevision',
      description: 'Registers with CodeDeploy a revision for the specified application.',
      successDescription: 'Success',
    })
    .input(RegisterApplicationRevisionInputSchema),
  postXAmzTargetCodeDeploy20141006RegisterOnPremisesInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.RegisterOnPremisesInstance',
      description:
        '<p>Registers an on-premises instance.</p> <note> <p>Only one IAM ARN (an IAM session ARN or IAM user ARN) is supported in the request. You cannot use both.</p> </note>',
      successDescription: 'Success',
    })
    .input(RegisterOnPremisesInstanceInputSchema),
  postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
      description: 'Removes one or more tags from one or more on-premises instances.',
      successDescription: 'Success',
    })
    .input(RemoveTagsFromOnPremisesInstancesInputSchema),
  postXAmzTargetCodeDeploy20141006SkipWaitTimeForInstanceTermination: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.SkipWaitTimeForInstanceTermination',
      description:
        'In a blue/green deployment, overrides any specified wait time and starts terminating instances immediately after the traffic routing is complete.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(SkipWaitTimeForInstanceTerminationInputSchema),
  postXAmzTargetCodeDeploy20141006StopDeployment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.StopDeployment',
      description: 'Attempts to stop an ongoing deployment.',
      successDescription: 'Success',
    })
    .input(StopDeploymentInputSchema)
    .output(StopDeploymentOutputSchema),
  postXAmzTargetCodeDeploy20141006TagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.TagResource',
      description:
        ' Associates the list of tags in the input <code>Tags</code> parameter with the resource identified by the <code>ResourceArn</code> input parameter. ',
      successDescription: 'Success',
    })
    .input(TagResourceInputSchema)
    .output(TagResourceOutputSchema),
  postXAmzTargetCodeDeploy20141006UntagResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.UntagResource',
      description:
        ' Disassociates a resource from a list of tags. The resource is identified by the <code>ResourceArn</code> input parameter. The tags are identified by the list of keys in the <code>TagKeys</code> input parameter. ',
      successDescription: 'Success',
    })
    .input(UntagResourceInputSchema)
    .output(UntagResourceOutputSchema),
  postXAmzTargetCodeDeploy20141006UpdateApplication: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication',
      description: 'Changes the name of an application.',
      successDescription: 'Success',
    })
    .input(UpdateApplicationInputSchema),
  postXAmzTargetCodeDeploy20141006UpdateDeploymentGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=CodeDeploy_20141006.UpdateDeploymentGroup',
      description: 'Changes information about a deployment group.',
      successDescription: 'Success',
    })
    .input(UpdateDeploymentGroupInputSchema)
    .output(UpdateDeploymentGroupOutputSchema),
}
