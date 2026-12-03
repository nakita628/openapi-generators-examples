import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddInstanceFleetInputSchema,
  AddInstanceFleetOutputSchema,
  AddInstanceGroupsInputSchema,
  AddInstanceGroupsOutputSchema,
  AddJobFlowStepsInputSchema,
  AddJobFlowStepsOutputSchema,
  AddTagsInputSchema,
  AddTagsOutputSchema,
  CancelStepsInputSchema,
  CancelStepsOutputSchema,
  ClusterIdSchema,
  ClusterStateListSchema,
  CreateSecurityConfigurationInputSchema,
  CreateSecurityConfigurationOutputSchema,
  CreateStudioInputSchema,
  CreateStudioOutputSchema,
  CreateStudioSessionMappingInputSchema,
  DateSchema,
  DeleteSecurityConfigurationInputSchema,
  DeleteSecurityConfigurationOutputSchema,
  DeleteStudioInputSchema,
  DeleteStudioSessionMappingInputSchema,
  DescribeClusterInputSchema,
  DescribeClusterOutputSchema,
  DescribeJobFlowsInputSchema,
  DescribeJobFlowsOutputSchema,
  DescribeNotebookExecutionInputSchema,
  DescribeNotebookExecutionOutputSchema,
  DescribeReleaseLabelInputSchema,
  DescribeReleaseLabelOutputSchema,
  DescribeSecurityConfigurationInputSchema,
  DescribeSecurityConfigurationOutputSchema,
  DescribeStepInputSchema,
  DescribeStepOutputSchema,
  DescribeStudioInputSchema,
  DescribeStudioOutputSchema,
  GetAutoTerminationPolicyInputSchema,
  GetAutoTerminationPolicyOutputSchema,
  GetBlockPublicAccessConfigurationInputSchema,
  GetBlockPublicAccessConfigurationOutputSchema,
  GetClusterSessionCredentialsInputSchema,
  GetClusterSessionCredentialsOutputSchema,
  GetManagedScalingPolicyInputSchema,
  GetManagedScalingPolicyOutputSchema,
  GetStudioSessionMappingInputSchema,
  GetStudioSessionMappingOutputSchema,
  IdentityTypeSchema,
  InstanceFleetIdSchema,
  InstanceFleetTypeSchema,
  InstanceGroupIdSchema,
  InstanceGroupTypeListSchema,
  InstanceStateListSchema,
  ListBootstrapActionsOutputSchema,
  ListClustersOutputSchema,
  ListInstanceFleetsOutputSchema,
  ListInstanceGroupsOutputSchema,
  ListInstancesOutputSchema,
  ListNotebookExecutionsOutputSchema,
  ListReleaseLabelsOutputSchema,
  ListSecurityConfigurationsOutputSchema,
  ListStepsOutputSchema,
  ListStudioSessionMappingsOutputSchema,
  ListStudiosOutputSchema,
  ModifyClusterInputSchema,
  ModifyClusterOutputSchema,
  ModifyInstanceFleetInputSchema,
  ModifyInstanceGroupsInputSchema,
  NotebookExecutionStatusSchema,
  PutAutoScalingPolicyInputSchema,
  PutAutoScalingPolicyOutputSchema,
  PutAutoTerminationPolicyInputSchema,
  PutAutoTerminationPolicyOutputSchema,
  PutBlockPublicAccessConfigurationInputSchema,
  PutBlockPublicAccessConfigurationOutputSchema,
  PutManagedScalingPolicyInputSchema,
  PutManagedScalingPolicyOutputSchema,
  ReleaseLabelFilterSchema,
  RemoveAutoScalingPolicyInputSchema,
  RemoveAutoScalingPolicyOutputSchema,
  RemoveAutoTerminationPolicyInputSchema,
  RemoveAutoTerminationPolicyOutputSchema,
  RemoveManagedScalingPolicyInputSchema,
  RemoveManagedScalingPolicyOutputSchema,
  RemoveTagsInputSchema,
  RemoveTagsOutputSchema,
  RunJobFlowInputSchema,
  RunJobFlowOutputSchema,
  SetTerminationProtectionInputSchema,
  SetVisibleToAllUsersInputSchema,
  StartNotebookExecutionInputSchema,
  StartNotebookExecutionOutputSchema,
  StepStateListSchema,
  StopNotebookExecutionInputSchema,
  TerminateJobFlowsInputSchema,
  UpdateStudioInputSchema,
  UpdateStudioSessionMappingInputSchema,
  XmlStringListSchema,
  XmlStringMaxLen256Schema,
} from './components'

export const contract = {
  postXAmzTargetElasticMapReduceAddInstanceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.AddInstanceFleet',
      description:
        '<p>Adds an instance fleet to a running cluster.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x.</p> </note>',
      successDescription: 'Success',
    })
    .input(AddInstanceFleetInputSchema)
    .output(AddInstanceFleetOutputSchema),
  postXAmzTargetElasticMapReduceAddInstanceGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.AddInstanceGroups',
      description: 'Adds one or more instance groups to a running cluster.',
      successDescription: 'Success',
    })
    .input(AddInstanceGroupsInputSchema)
    .output(AddInstanceGroupsOutputSchema),
  postXAmzTargetElasticMapReduceAddJobFlowSteps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.AddJobFlowSteps',
      description:
        '<p>AddJobFlowSteps adds new steps to a running cluster. A maximum of 256 steps are allowed in each job flow.</p> <p>If your cluster is long-running (such as a Hive data warehouse) or complex, you may require more than 256 steps to process your data. You can bypass the 256-step limitation in various ways, including using SSH to connect to the master node and submitting queries directly to the software running on the master node, such as Hive and Hadoop.</p> <p>A step specifies the location of a JAR file stored either on the master node of the cluster or in Amazon S3. Each step is performed by the main function of the main class of the JAR file. The main class can be specified either in the manifest of the JAR or by using the MainFunction parameter of the step.</p> <p>Amazon EMR executes each step in the order listed. For a step to be considered complete, the main function must exit with a zero exit code and all Hadoop jobs started while the step was running must have completed and run successfully.</p> <p>You can only add steps to a cluster that is in one of the following states: STARTING, BOOTSTRAPPING, RUNNING, or WAITING.</p> <note> <p>The string values passed into <code>HadoopJarStep</code> object cannot exceed a total of 10240 characters.</p> </note>',
      successDescription: 'Success',
    })
    .input(AddJobFlowStepsInputSchema)
    .output(AddJobFlowStepsOutputSchema),
  postXAmzTargetElasticMapReduceAddTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.AddTags',
      description:
        'Adds tags to an Amazon EMR resource, such as a cluster or an Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. ',
      successDescription: 'Success',
    })
    .input(AddTagsInputSchema)
    .output(AddTagsOutputSchema),
  postXAmzTargetElasticMapReduceCancelSteps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.CancelSteps',
      description:
        'Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a step will be canceled, even if the request is successfully submitted. When you use Amazon EMR versions 5.28.0 and later, you can cancel steps that are in a <code>PENDING</code> or <code>RUNNING</code> state. In earlier versions of Amazon EMR, you can only cancel steps that are in a <code>PENDING</code> state. ',
      successDescription: 'Success',
    })
    .input(CancelStepsInputSchema)
    .output(CancelStepsOutputSchema),
  postXAmzTargetElasticMapReduceCreateSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.CreateSecurityConfiguration',
      description:
        'Creates a security configuration, which is stored in the service and can be specified when a cluster is created.',
      successDescription: 'Success',
    })
    .input(CreateSecurityConfigurationInputSchema)
    .output(CreateSecurityConfigurationOutputSchema),
  postXAmzTargetElasticMapReduceCreateStudio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.CreateStudio',
      description: 'Creates a new Amazon EMR Studio.',
      successDescription: 'Success',
    })
    .input(CreateStudioInputSchema)
    .output(CreateStudioOutputSchema),
  postXAmzTargetElasticMapReduceCreateStudioSessionMapping: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.CreateStudioSessionMapping',
      description:
        'Maps a user or group to the Amazon EMR Studio specified by <code>StudioId</code>, and applies a session policy to refine Studio permissions for that user or group. Use <code>CreateStudioSessionMapping</code> to assign users to a Studio when you use IAM Identity Center authentication. For instructions on how to assign users to a Studio when you use IAM authentication, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-studio-manage-users.html#emr-studio-assign-users-groups">Assign a user or group to your EMR Studio</a>.',
      successDescription: 'Success',
    })
    .input(CreateStudioSessionMappingInputSchema),
  postXAmzTargetElasticMapReduceDeleteSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DeleteSecurityConfiguration',
      description: 'Deletes a security configuration.',
      successDescription: 'Success',
    })
    .input(DeleteSecurityConfigurationInputSchema)
    .output(DeleteSecurityConfigurationOutputSchema),
  postXAmzTargetElasticMapReduceDeleteStudio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DeleteStudio',
      description: 'Removes an Amazon EMR Studio from the Studio metadata store.',
      successDescription: 'Success',
    })
    .input(DeleteStudioInputSchema),
  postXAmzTargetElasticMapReduceDeleteStudioSessionMapping: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DeleteStudioSessionMapping',
      description: 'Removes a user or group from an Amazon EMR Studio.',
      successDescription: 'Success',
    })
    .input(DeleteStudioSessionMappingInputSchema),
  postXAmzTargetElasticMapReduceDescribeCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeCluster',
      description:
        'Provides cluster-level details including status, hardware and software configuration, VPC settings, and so on.',
      successDescription: 'Success',
    })
    .input(DescribeClusterInputSchema)
    .output(DescribeClusterOutputSchema),
  postXAmzTargetElasticMapReduceDescribeJobFlows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeJobFlows',
      description:
        '<p>This API is no longer supported and will eventually be removed. We recommend you use <a>ListClusters</a>, <a>DescribeCluster</a>, <a>ListSteps</a>, <a>ListInstanceGroups</a> and <a>ListBootstrapActions</a> instead.</p> <p>DescribeJobFlows returns a list of job flows that match all of the supplied parameters. The parameters can include a list of job flow IDs, job flow states, and restrictions on job flow creation date and time.</p> <p>Regardless of supplied parameters, only job flows created within the last two months are returned.</p> <p>If no parameters are supplied, then job flows matching either of the following criteria are returned:</p> <ul> <li> <p>Job flows created and completed in the last two weeks</p> </li> <li> <p> Job flows created within the last two months that are in one of the following states: <code>RUNNING</code>, <code>WAITING</code>, <code>SHUTTING_DOWN</code>, <code>STARTING</code> </p> </li> </ul> <p>Amazon EMR can return a maximum of 512 job flow descriptions.</p>',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(DescribeJobFlowsInputSchema)
    .output(DescribeJobFlowsOutputSchema),
  postXAmzTargetElasticMapReduceDescribeNotebookExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
      description: 'Provides details of a notebook execution.',
      successDescription: 'Success',
    })
    .input(DescribeNotebookExecutionInputSchema)
    .output(DescribeNotebookExecutionOutputSchema),
  postXAmzTargetElasticMapReduceDescribeReleaseLabel: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
      description:
        'Provides EMR release label details, such as releases available the region where the API request is run, and the available applications for a specific EMR release label. Can also list EMR release versions that support a specified version of Spark.',
      successDescription: 'Success',
    })
    .input(DescribeReleaseLabelInputSchema)
    .output(DescribeReleaseLabelOutputSchema),
  postXAmzTargetElasticMapReduceDescribeSecurityConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
      description:
        'Provides the details of a security configuration by returning the configuration JSON.',
      successDescription: 'Success',
    })
    .input(DescribeSecurityConfigurationInputSchema)
    .output(DescribeSecurityConfigurationOutputSchema),
  postXAmzTargetElasticMapReduceDescribeStep: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
      description: 'Provides more detail about the cluster step.',
      successDescription: 'Success',
    })
    .input(DescribeStepInputSchema)
    .output(DescribeStepOutputSchema),
  postXAmzTargetElasticMapReduceDescribeStudio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
      description:
        'Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on.',
      successDescription: 'Success',
    })
    .input(DescribeStudioInputSchema)
    .output(DescribeStudioOutputSchema),
  postXAmzTargetElasticMapReduceGetAutoTerminationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.GetAutoTerminationPolicy',
      description: 'Returns the auto-termination policy for an Amazon EMR cluster.',
      successDescription: 'Success',
    })
    .input(GetAutoTerminationPolicyInputSchema)
    .output(GetAutoTerminationPolicyOutputSchema),
  postXAmzTargetElasticMapReduceGetBlockPublicAccessConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.GetBlockPublicAccessConfiguration',
      description:
        'Returns the Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(GetBlockPublicAccessConfigurationInputSchema)
    .output(GetBlockPublicAccessConfigurationOutputSchema),
  postXAmzTargetElasticMapReduceGetClusterSessionCredentials: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.GetClusterSessionCredentials',
      description:
        'Provides temporary, HTTP basic credentials that are associated with a given runtime IAM role and used by a cluster with fine-grained access control activated. You can use these credentials to connect to cluster endpoints that support username and password authentication.',
      successDescription: 'Success',
    })
    .input(GetClusterSessionCredentialsInputSchema)
    .output(GetClusterSessionCredentialsOutputSchema),
  postXAmzTargetElasticMapReduceGetManagedScalingPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.GetManagedScalingPolicy',
      description: 'Fetches the attached managed scaling policy for an Amazon EMR cluster. ',
      successDescription: 'Success',
    })
    .input(GetManagedScalingPolicyInputSchema)
    .output(GetManagedScalingPolicyOutputSchema),
  postXAmzTargetElasticMapReduceGetStudioSessionMapping: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.GetStudioSessionMapping',
      description:
        'Fetches mapping details for the specified Amazon EMR Studio and identity (user or group).',
      successDescription: 'Success',
    })
    .input(GetStudioSessionMappingInputSchema)
    .output(GetStudioSessionMappingOutputSchema),
  postXAmzTargetElasticMapReduceListBootstrapActions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListBootstrapActions',
      description: 'Provides information about the bootstrap actions associated with a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({ description: 'The cluster identifier for the bootstrap actions to list.' }),
        ),
      }),
    )
    .output(ListBootstrapActionsOutputSchema),
  postXAmzTargetElasticMapReduceListClusters: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListClusters',
      description:
        'Provides the status of all clusters visible to this Amazon Web Services account. Allows you to filter the list of clusters based on certain criteria; for example, filtering by cluster creation date and time or by status. This call returns a maximum of 50 clusters in unsorted order per call, but returns a marker to track the paging of the cluster list across multiple ListClusters calls.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        CreatedAfter: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'The creation date and time beginning value filter for listing clusters.',
              }),
          )
          .exactOptional(),
        CreatedBefore: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description: 'The creation date and time end value filter for listing clusters.',
              }),
          )
          .exactOptional(),
        ClusterStates: z
          .intersection(
            ClusterStateListSchema,
            z
              .any()
              .meta({
                description:
                  'The cluster state filters to apply when listing clusters. Clusters that change state while this action runs may be not be returned as expected in the list of clusters.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListClustersOutputSchema),
  postXAmzTargetElasticMapReduceListInstanceFleets: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceFleets',
      description:
        '<p>Lists all available details about the instance fleets in a cluster.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z.any().meta({ description: 'The unique identifier of the cluster.' }),
        ),
      }),
    )
    .output(ListInstanceFleetsOutputSchema),
  postXAmzTargetElasticMapReduceListInstanceGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListInstanceGroups',
      description: 'Provides all available details about the instance groups in a cluster.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the cluster for which to list the instance groups.',
            }),
        ),
      }),
    )
    .output(ListInstanceGroupsOutputSchema),
  postXAmzTargetElasticMapReduceListInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListInstances',
      description:
        'Provides information for all active EC2 instances and EC2 instances terminated in the last 30 days, up to a maximum of 2,000. EC2 instances in any of the following states are considered active: AWAITING_FULFILLMENT, PROVISIONING, BOOTSTRAPPING, RUNNING.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier of the cluster for which to list the instances.',
            }),
        ),
        InstanceGroupId: z
          .intersection(
            InstanceGroupIdSchema,
            z
              .any()
              .meta({
                description:
                  'The identifier of the instance group for which to list the instances.',
              }),
          )
          .exactOptional(),
        InstanceGroupTypes: z
          .intersection(
            InstanceGroupTypeListSchema,
            z
              .any()
              .meta({ description: 'The type of instance group for which to list the instances.' }),
          )
          .exactOptional(),
        InstanceFleetId: z
          .intersection(
            InstanceFleetIdSchema,
            z.any().meta({ description: 'The unique identifier of the instance fleet.' }),
          )
          .exactOptional(),
        InstanceFleetType: z
          .intersection(
            InstanceFleetTypeSchema,
            z
              .any()
              .meta({
                description:
                  'The node type of the instance fleet. For example MASTER, CORE, or TASK.',
              }),
          )
          .exactOptional(),
        InstanceStates: z
          .intersection(
            InstanceStateListSchema,
            z
              .any()
              .meta({
                description:
                  'A list of instance states that will filter the instances returned with this request.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListInstancesOutputSchema),
  postXAmzTargetElasticMapReduceListNotebookExecutions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListNotebookExecutions',
      description:
        'Provides summaries of all notebook executions. You can filter the list based on multiple criteria such as status, time range, and editor id. Returns a maximum of 50 notebook executions and a marker to track the paging of a longer notebook execution list across multiple <code>ListNotebookExecution</code> calls.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        EditorId: z
          .intersection(
            XmlStringMaxLen256Schema,
            z
              .any()
              .meta({
                description: 'The unique ID of the editor associated with the notebook execution.',
              }),
          )
          .exactOptional(),
        Status: z
          .intersection(
            NotebookExecutionStatusSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The status filter for listing notebook executions.</p> <ul> <li> <p> <code>START_PENDING</code> indicates that the cluster has received the execution request but execution has not begun.</p> </li> <li> <p> <code>STARTING</code> indicates that the execution is starting on the cluster.</p> </li> <li> <p> <code>RUNNING</code> indicates that the execution is being processed by the cluster.</p> </li> <li> <p> <code>FINISHING</code> indicates that execution processing is in the final stages.</p> </li> <li> <p> <code>FINISHED</code> indicates that the execution has completed without error.</p> </li> <li> <p> <code>FAILING</code> indicates that the execution is failing and will not finish successfully.</p> </li> <li> <p> <code>FAILED</code> indicates that the execution failed.</p> </li> <li> <p> <code>STOP_PENDING</code> indicates that the cluster has received a <code>StopNotebookExecution</code> request and the stop is pending.</p> </li> <li> <p> <code>STOPPING</code> indicates that the cluster is in the process of stopping the execution as a result of a <code>StopNotebookExecution</code> request.</p> </li> <li> <p> <code>STOPPED</code> indicates that the execution stopped because of a <code>StopNotebookExecution</code> request.</p> </li> </ul>',
              }),
          )
          .exactOptional(),
        From: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'The beginning of time range filter for listing notebook executions. The default is the timestamp of 30 days ago.',
              }),
          )
          .exactOptional(),
        To: z
          .intersection(
            DateSchema,
            z
              .any()
              .meta({
                description:
                  'The end of time range filter for listing notebook executions. The default is the current timestamp.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNotebookExecutionsOutputSchema),
  postXAmzTargetElasticMapReduceListReleaseLabels: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
      description:
        'Retrieves release labels of EMR services in the region where the API is called.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ReleaseLabelFilterSchema,
            z
              .any()
              .meta({
                description:
                  'Filters the results of the request. <code>Prefix</code> specifies the prefix of release labels to return. <code>Application</code> specifies the application (with/without version) of release labels to return.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListReleaseLabelsOutputSchema),
  postXAmzTargetElasticMapReduceListSecurityConfigurations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListSecurityConfigurations',
      description:
        'Lists all the security configurations visible to this account, providing their creation dates and times, and their names. This call returns a maximum of 50 clusters per call, but returns a marker to track the paging of the cluster list across multiple ListSecurityConfigurations calls.',
      successDescription: 'Success',
    })
    .input(z.object({ Marker: z.string().exactOptional() }))
    .output(ListSecurityConfigurationsOutputSchema),
  postXAmzTargetElasticMapReduceListSteps: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListSteps',
      description:
        'Provides a list of steps for the cluster in reverse order unless you specify <code>stepIds</code> with the request or filter by <code>StepStates</code>. You can specify a maximum of 10 <code>stepIDs</code>. The CLI automatically paginates results to return a list greater than 50 steps. To return more than 50 steps using the CLI, specify a <code>Marker</code>, which is a pagination token that indicates the next set of steps to retrieve.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        ClusterId: z.intersection(
          ClusterIdSchema,
          z
            .any()
            .meta({ description: 'The identifier of the cluster for which to list the steps.' }),
        ),
        StepStates: z
          .intersection(
            StepStateListSchema,
            z
              .any()
              .meta({ description: 'The filter to limit the step list based on certain states.' }),
          )
          .exactOptional(),
        StepIds: z
          .intersection(
            XmlStringListSchema,
            z
              .any()
              .meta({
                description:
                  'The filter to limit the step list based on the identifier of the steps. You can specify a maximum of ten Step IDs. The character constraint applies to the overall length of the array.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStepsOutputSchema),
  postXAmzTargetElasticMapReduceListStudioSessionMappings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListStudioSessionMappings',
      description:
        'Returns a list of all user or group session mappings for the Amazon EMR Studio specified by <code>StudioId</code>.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        Marker: z.string().exactOptional(),
        StudioId: z
          .intersection(
            XmlStringMaxLen256Schema,
            z.any().meta({ description: 'The ID of the Amazon EMR Studio.' }),
          )
          .exactOptional(),
        IdentityType: z
          .intersection(
            IdentityTypeSchema,
            z
              .any()
              .meta({
                description:
                  'Specifies whether to return session mappings for users or groups. If not specified, the results include session mapping details for both users and groups.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListStudioSessionMappingsOutputSchema),
  postXAmzTargetElasticMapReduceListStudios: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ListStudios',
      description:
        'Returns a list of all Amazon EMR Studios associated with the Amazon Web Services account. The list includes details such as ID, Studio Access URL, and creation time for each Studio.',
      successDescription: 'Success',
    })
    .input(z.object({ Marker: z.string().exactOptional() }))
    .output(ListStudiosOutputSchema),
  postXAmzTargetElasticMapReduceModifyCluster: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ModifyCluster',
      description:
        'Modifies the number of steps that can be executed concurrently for the cluster specified using ClusterID.',
      successDescription: 'Success',
    })
    .input(ModifyClusterInputSchema)
    .output(ModifyClusterOutputSchema),
  postXAmzTargetElasticMapReduceModifyInstanceFleet: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceFleet',
      description:
        '<p>Modifies the target On-Demand and target Spot capacities for the instance fleet with the specified InstanceFleetID within the cluster specified using ClusterID. The call either succeeds or fails atomically.</p> <note> <p>The instance fleet configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions.</p> </note>',
      successDescription: 'Success',
    })
    .input(ModifyInstanceFleetInputSchema),
  postXAmzTargetElasticMapReduceModifyInstanceGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.ModifyInstanceGroups',
      description:
        'ModifyInstanceGroups modifies the number of nodes and configuration settings of an instance group. The input parameters include the new target instance count for the group and the instance group ID. The call will either succeed or fail atomically.',
      successDescription: 'Success',
    })
    .input(ModifyInstanceGroupsInputSchema),
  postXAmzTargetElasticMapReducePutAutoScalingPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.PutAutoScalingPolicy',
      description:
        'Creates or updates an automatic scaling policy for a core instance group or task instance group in an Amazon EMR cluster. The automatic scaling policy defines how an instance group dynamically adds and terminates EC2 instances in response to the value of a CloudWatch metric.',
      successDescription: 'Success',
    })
    .input(PutAutoScalingPolicyInputSchema)
    .output(PutAutoScalingPolicyOutputSchema),
  postXAmzTargetElasticMapReducePutAutoTerminationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.PutAutoTerminationPolicy',
      description:
        '<note> <p>Auto-termination is supported in Amazon EMR versions 5.30.0 and 6.1.0 and later. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-auto-termination-policy.html">Using an auto-termination policy</a>.</p> </note> <p>Creates or updates an auto-termination policy for an Amazon EMR cluster. An auto-termination policy defines the amount of idle time in seconds after which a cluster automatically terminates. For alternative cluster termination options, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-termination.html">Control cluster termination</a>.</p>',
      successDescription: 'Success',
    })
    .input(PutAutoTerminationPolicyInputSchema)
    .output(PutAutoTerminationPolicyOutputSchema),
  postXAmzTargetElasticMapReducePutBlockPublicAccessConfiguration: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.PutBlockPublicAccessConfiguration',
      description:
        'Creates or updates an Amazon EMR block public access configuration for your Amazon Web Services account in the current Region. For more information see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/configure-block-public-access.html">Configure Block Public Access for Amazon EMR</a> in the <i>Amazon EMR Management Guide</i>.',
      successDescription: 'Success',
    })
    .input(PutBlockPublicAccessConfigurationInputSchema)
    .output(PutBlockPublicAccessConfigurationOutputSchema),
  postXAmzTargetElasticMapReducePutManagedScalingPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.PutManagedScalingPolicy',
      description:
        'Creates or updates a managed scaling policy for an Amazon EMR cluster. The managed scaling policy defines the limits for resources, such as EC2 instances that can be added or terminated from a cluster. The policy only applies to the core and task nodes. The master node cannot be scaled after initial configuration. ',
      successDescription: 'Success',
    })
    .input(PutManagedScalingPolicyInputSchema)
    .output(PutManagedScalingPolicyOutputSchema),
  postXAmzTargetElasticMapReduceRemoveAutoScalingPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.RemoveAutoScalingPolicy',
      description:
        'Removes an automatic scaling policy from a specified instance group within an EMR cluster.',
      successDescription: 'Success',
    })
    .input(RemoveAutoScalingPolicyInputSchema)
    .output(RemoveAutoScalingPolicyOutputSchema),
  postXAmzTargetElasticMapReduceRemoveAutoTerminationPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.RemoveAutoTerminationPolicy',
      description: 'Removes an auto-termination policy from an Amazon EMR cluster.',
      successDescription: 'Success',
    })
    .input(RemoveAutoTerminationPolicyInputSchema)
    .output(RemoveAutoTerminationPolicyOutputSchema),
  postXAmzTargetElasticMapReduceRemoveManagedScalingPolicy: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.RemoveManagedScalingPolicy',
      description: ' Removes a managed scaling policy from a specified EMR cluster. ',
      successDescription: 'Success',
    })
    .input(RemoveManagedScalingPolicyInputSchema)
    .output(RemoveManagedScalingPolicyOutputSchema),
  postXAmzTargetElasticMapReduceRemoveTags: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.RemoveTags',
      description:
        '<p>Removes tags from an Amazon EMR resource, such as a cluster or Amazon EMR Studio. Tags make it easier to associate resources in various ways, such as grouping clusters to track your Amazon EMR resource allocation costs. For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-tags.html">Tag Clusters</a>. </p> <p>The following example removes the stack tag with value Prod from a cluster:</p>',
      successDescription: 'Success',
    })
    .input(RemoveTagsInputSchema)
    .output(RemoveTagsOutputSchema),
  postXAmzTargetElasticMapReduceRunJobFlow: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.RunJobFlow',
      description:
        '<p>RunJobFlow creates and starts running a new cluster (job flow). The cluster runs the steps specified. After the steps complete, the cluster stops and the HDFS partition is lost. To prevent loss of data, configure the last step of the job flow to store results in Amazon S3. If the <a>JobFlowInstancesConfig</a> <code>KeepJobFlowAliveWhenNoSteps</code> parameter is set to <code>TRUE</code>, the cluster transitions to the WAITING state rather than shutting down after the steps have completed. </p> <p>For additional protection, you can set the <a>JobFlowInstancesConfig</a> <code>TerminationProtected</code> parameter to <code>TRUE</code> to lock the cluster and prevent it from being terminated by API call, user intervention, or in the event of a job flow error.</p> <p>A maximum of 256 steps are allowed in each job flow.</p> <p>If your cluster is long-running (such as a Hive data warehouse) or complex, you may require more than 256 steps to process your data. You can bypass the 256-step limitation in various ways, including using the SSH shell to connect to the master node and submitting queries directly to the software running on the master node, such as Hive and Hadoop.</p> <p>For long-running clusters, we recommend that you periodically store your results.</p> <note> <p>The instance fleets configuration is available only in Amazon EMR versions 4.8.0 and later, excluding 5.0.x versions. The RunJobFlow request can contain InstanceFleets parameters or InstanceGroups parameters, but not both.</p> </note>',
      successDescription: 'Success',
    })
    .input(RunJobFlowInputSchema)
    .output(RunJobFlowOutputSchema),
  postXAmzTargetElasticMapReduceSetTerminationProtection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.SetTerminationProtection',
      description:
        '<p>SetTerminationProtection locks a cluster (job flow) so the EC2 instances in the cluster cannot be terminated by user intervention, an API call, or in the event of a job-flow error. The cluster still terminates upon successful completion of the job flow. Calling <code>SetTerminationProtection</code> on a cluster is similar to calling the Amazon EC2 <code>DisableAPITermination</code> API on all EC2 instances in a cluster.</p> <p> <code>SetTerminationProtection</code> is used to prevent accidental termination of a cluster and to ensure that in the event of an error, the instances persist so that you can recover any data stored in their ephemeral instance storage.</p> <p> To terminate a cluster that has been locked by setting <code>SetTerminationProtection</code> to <code>true</code>, you must first unlock the job flow by a subsequent call to <code>SetTerminationProtection</code> in which you set the value to <code>false</code>. </p> <p> For more information, see<a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/UsingEMR_TerminationProtection.html">Managing Cluster Termination</a> in the <i>Amazon EMR Management Guide</i>. </p>',
      successDescription: 'Success',
    })
    .input(SetTerminationProtectionInputSchema),
  postXAmzTargetElasticMapReduceSetVisibleToAllUsers: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.SetVisibleToAllUsers',
      description:
        '<important> <p>The SetVisibleToAllUsers parameter is no longer supported. Your cluster may be visible to all users in your account. To restrict cluster access using an IAM policy, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-access-iam.html">Identity and Access Management for EMR</a>. </p> </important> <p>Sets the <a>Cluster$VisibleToAllUsers</a> value for an EMR cluster. When <code>true</code>, IAM principals in the Amazon Web Services account can perform EMR cluster actions that their IAM policies allow. When <code>false</code>, only the IAM principal that created the cluster and the Amazon Web Services account root user can perform EMR actions on the cluster, regardless of IAM permissions policies attached to other IAM principals.</p> <p>This action works on running clusters. When you create a cluster, use the <a>RunJobFlowInput$VisibleToAllUsers</a> parameter.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/security_iam_emr-with-iam.html#security_set_visible_to_all_users">Understanding the EMR Cluster VisibleToAllUsers Setting</a> in the <i>Amazon EMRManagement Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(SetVisibleToAllUsersInputSchema),
  postXAmzTargetElasticMapReduceStartNotebookExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.StartNotebookExecution',
      description: 'Starts a notebook execution.',
      successDescription: 'Success',
    })
    .input(StartNotebookExecutionInputSchema)
    .output(StartNotebookExecutionOutputSchema),
  postXAmzTargetElasticMapReduceStopNotebookExecution: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.StopNotebookExecution',
      description: 'Stops a notebook execution.',
      successDescription: 'Success',
    })
    .input(StopNotebookExecutionInputSchema),
  postXAmzTargetElasticMapReduceTerminateJobFlows: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.TerminateJobFlows',
      description:
        '<p>TerminateJobFlows shuts a list of clusters (job flows) down. When a job flow is shut down, any step not yet completed is canceled and the EC2 instances on which the cluster is running are stopped. Any log files not already saved are uploaded to Amazon S3 if a LogUri was specified when the cluster was created.</p> <p>The maximum number of clusters allowed is 10. The call to <code>TerminateJobFlows</code> is asynchronous. Depending on the configuration of the cluster, it may take up to 1-5 minutes for the cluster to completely terminate and release allocated resources, such as Amazon EC2 instances.</p>',
      successDescription: 'Success',
    })
    .input(TerminateJobFlowsInputSchema),
  postXAmzTargetElasticMapReduceUpdateStudio: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.UpdateStudio',
      description:
        'Updates an Amazon EMR Studio configuration, including attributes such as name, description, and subnets.',
      successDescription: 'Success',
    })
    .input(UpdateStudioInputSchema),
  postXAmzTargetElasticMapReduceUpdateStudioSessionMapping: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=ElasticMapReduce.UpdateStudioSessionMapping',
      description:
        'Updates the session policy attached to the user or group for the specified Amazon EMR Studio.',
      successDescription: 'Success',
    })
    .input(UpdateStudioSessionMappingInputSchema),
}
