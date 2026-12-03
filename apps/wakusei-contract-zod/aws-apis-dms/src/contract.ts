import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddTagsToResourceMessageSchema,
  AddTagsToResourceResponseSchema,
  ApplyPendingMaintenanceActionMessageSchema,
  ApplyPendingMaintenanceActionResponseSchema,
  BatchStartRecommendationsRequestSchema,
  BatchStartRecommendationsResponseSchema,
  BooleanOptionalSchema,
  CancelReplicationTaskAssessmentRunMessageSchema,
  CancelReplicationTaskAssessmentRunResponseSchema,
  CreateEndpointMessageSchema,
  CreateEndpointResponseSchema,
  CreateEventSubscriptionMessageSchema,
  CreateEventSubscriptionResponseSchema,
  CreateFleetAdvisorCollectorRequestSchema,
  CreateFleetAdvisorCollectorResponseSchema,
  CreateReplicationInstanceMessageSchema,
  CreateReplicationInstanceResponseSchema,
  CreateReplicationSubnetGroupMessageSchema,
  CreateReplicationSubnetGroupResponseSchema,
  CreateReplicationTaskMessageSchema,
  CreateReplicationTaskResponseSchema,
  DeleteCertificateMessageSchema,
  DeleteCertificateResponseSchema,
  DeleteCollectorRequestSchema,
  DeleteConnectionMessageSchema,
  DeleteConnectionResponseSchema,
  DeleteEndpointMessageSchema,
  DeleteEndpointResponseSchema,
  DeleteEventSubscriptionMessageSchema,
  DeleteEventSubscriptionResponseSchema,
  DeleteFleetAdvisorDatabasesRequestSchema,
  DeleteFleetAdvisorDatabasesResponseSchema,
  DeleteReplicationInstanceMessageSchema,
  DeleteReplicationInstanceResponseSchema,
  DeleteReplicationSubnetGroupMessageSchema,
  DeleteReplicationSubnetGroupResponseSchema,
  DeleteReplicationTaskAssessmentRunMessageSchema,
  DeleteReplicationTaskAssessmentRunResponseSchema,
  DeleteReplicationTaskMessageSchema,
  DeleteReplicationTaskResponseSchema,
  DescribeAccountAttributesMessageSchema,
  DescribeAccountAttributesResponseSchema,
  DescribeApplicableIndividualAssessmentsResponseSchema,
  DescribeCertificatesResponseSchema,
  DescribeConnectionsResponseSchema,
  DescribeEndpointSettingsResponseSchema,
  DescribeEndpointTypesResponseSchema,
  DescribeEndpointsResponseSchema,
  DescribeEventCategoriesMessageSchema,
  DescribeEventCategoriesResponseSchema,
  DescribeEventSubscriptionsResponseSchema,
  DescribeEventsResponseSchema,
  DescribeFleetAdvisorCollectorsResponseSchema,
  DescribeFleetAdvisorDatabasesResponseSchema,
  DescribeFleetAdvisorLsaAnalysisResponseSchema,
  DescribeFleetAdvisorSchemaObjectSummaryResponseSchema,
  DescribeFleetAdvisorSchemasResponseSchema,
  DescribeOrderableReplicationInstancesResponseSchema,
  DescribePendingMaintenanceActionsResponseSchema,
  DescribeRecommendationLimitationsResponseSchema,
  DescribeRecommendationsResponseSchema,
  DescribeRefreshSchemasStatusMessageSchema,
  DescribeRefreshSchemasStatusResponseSchema,
  DescribeReplicationInstanceTaskLogsResponseSchema,
  DescribeReplicationInstancesResponseSchema,
  DescribeReplicationSubnetGroupsResponseSchema,
  DescribeReplicationTaskAssessmentResultsResponseSchema,
  DescribeReplicationTaskAssessmentRunsResponseSchema,
  DescribeReplicationTaskIndividualAssessmentsResponseSchema,
  DescribeReplicationTasksResponseSchema,
  DescribeSchemasResponseSchema,
  DescribeTableStatisticsResponseSchema,
  EventCategoriesListSchema,
  FilterListSchema,
  ImportCertificateMessageSchema,
  ImportCertificateResponseSchema,
  IntegerOptionalSchema,
  ListTagsForResourceMessageSchema,
  ListTagsForResourceResponseSchema,
  MigrationTypeValueSchema,
  ModifyEndpointMessageSchema,
  ModifyEndpointResponseSchema,
  ModifyEventSubscriptionMessageSchema,
  ModifyEventSubscriptionResponseSchema,
  ModifyReplicationInstanceMessageSchema,
  ModifyReplicationInstanceResponseSchema,
  ModifyReplicationSubnetGroupMessageSchema,
  ModifyReplicationSubnetGroupResponseSchema,
  ModifyReplicationTaskMessageSchema,
  ModifyReplicationTaskResponseSchema,
  MoveReplicationTaskMessageSchema,
  MoveReplicationTaskResponseSchema,
  RebootReplicationInstanceMessageSchema,
  RebootReplicationInstanceResponseSchema,
  RefreshSchemasMessageSchema,
  RefreshSchemasResponseSchema,
  ReloadTablesMessageSchema,
  ReloadTablesResponseSchema,
  RemoveTagsFromResourceMessageSchema,
  RemoveTagsFromResourceResponseSchema,
  RunFleetAdvisorLsaAnalysisResponseSchema,
  SourceTypeSchema,
  StartRecommendationsRequestSchema,
  StartReplicationTaskAssessmentMessageSchema,
  StartReplicationTaskAssessmentResponseSchema,
  StartReplicationTaskAssessmentRunMessageSchema,
  StartReplicationTaskAssessmentRunResponseSchema,
  StartReplicationTaskMessageSchema,
  StartReplicationTaskResponseSchema,
  StopReplicationTaskMessageSchema,
  StopReplicationTaskResponseSchema,
  StringSchema,
  TStampSchema,
  TestConnectionMessageSchema,
  TestConnectionResponseSchema,
  UpdateSubscriptionsToEventBridgeMessageSchema,
  UpdateSubscriptionsToEventBridgeResponseSchema,
} from './components'

export const contract = {
  postXAmzTargetAmazonDMSv20160101AddTagsToResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
      description:
        'Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      successDescription: 'Success',
    })
    .input(AddTagsToResourceMessageSchema)
    .output(AddTagsToResourceResponseSchema),
  postXAmzTargetAmazonDMSv20160101ApplyPendingMaintenanceAction: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ApplyPendingMaintenanceAction',
      description:
        'Applies a pending maintenance action to a resource (for example, to a replication instance).',
      successDescription: 'Success',
    })
    .input(ApplyPendingMaintenanceActionMessageSchema)
    .output(ApplyPendingMaintenanceActionResponseSchema),
  postXAmzTargetAmazonDMSv20160101BatchStartRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.BatchStartRecommendations',
      description:
        '<p>Starts the analysis of up to 20 source databases to recommend target engines for each source database. This is a batch version of <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_StartRecommendations.html">StartRecommendations</a>.</p> <p>The result of analysis of each source database is reported individually in the response. Because the batch request can result in a combination of successful and unsuccessful actions, you should check for batch errors even when the call returns an HTTP status code of <code>200</code>.</p>',
      successDescription: 'Success',
    })
    .input(BatchStartRecommendationsRequestSchema)
    .output(BatchStartRecommendationsResponseSchema),
  postXAmzTargetAmazonDMSv20160101CancelReplicationTaskAssessmentRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CancelReplicationTaskAssessmentRun',
      description:
        "<p>Cancels a single premigration assessment run.</p> <p>This operation prevents any individual assessments from running if they haven't started running. It also attempts to cancel any individual assessments that are currently running.</p>",
      successDescription: 'Success',
    })
    .input(CancelReplicationTaskAssessmentRunMessageSchema)
    .output(CancelReplicationTaskAssessmentRunResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateEndpoint',
      description:
        "<p>Creates an endpoint using the provided settings.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>CreateEndpoint</code> API call. Specifying <code>DatabaseName</code> when you create a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
      successDescription: 'Success',
    })
    .input(CreateEndpointMessageSchema)
    .output(CreateEndpointResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
      description:
        '<p> Creates an DMS event notification subscription. </p> <p>You can specify the type of source (<code>SourceType</code>) you want to be notified of, provide a list of DMS source IDs (<code>SourceIds</code>) that triggers the events, and provide a list of event categories (<code>EventCategories</code>) for events you want to be notified of. If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType = replication-instance</code> and <code>SourceIdentifier = my-replinstance</code>, you will be notified of all the replication instance events for the specified source. If you specify a <code>SourceType</code> but don\'t specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your DMS sources. If you don\'t specify either <code>SourceType</code> nor <code>SourceIdentifier</code>, you will be notified of events generated from all DMS sources belonging to your customer account.</p> <p>For more information about DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(CreateEventSubscriptionMessageSchema)
    .output(CreateEventSubscriptionResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateFleetAdvisorCollector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
      description: 'Creates a Fleet Advisor collector using the specified parameters.',
      successDescription: 'Success',
    })
    .input(CreateFleetAdvisorCollectorRequestSchema)
    .output(CreateFleetAdvisorCollectorResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateReplicationInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationInstance',
      description:
        '<p>Creates the replication instance using the specified parameters.</p> <p>DMS requires that your account have certain roles with appropriate permissions before you can create a replication instance. For information on the required roles, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.APIRole">Creating the IAM Roles to Use With the CLI and DMS API</a>. For information on the required permissions, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Security.html#CHAP_Security.IAMPermissions">IAM Permissions Needed to Use DMS</a>.</p>',
      successDescription: 'Success',
    })
    .input(CreateReplicationInstanceMessageSchema)
    .output(CreateReplicationInstanceResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateReplicationSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationSubnetGroup',
      description:
        '<p>Creates a replication subnet group given a list of the subnet IDs in a VPC.</p> <p>The VPC needs to have at least one subnet in at least two availability zones in the Amazon Web Services Region, otherwise the service will throw a <code>ReplicationSubnetGroupDoesNotCoverEnoughAZs</code> exception.</p>',
      successDescription: 'Success',
    })
    .input(CreateReplicationSubnetGroupMessageSchema)
    .output(CreateReplicationSubnetGroupResponseSchema),
  postXAmzTargetAmazonDMSv20160101CreateReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.CreateReplicationTask',
      description: 'Creates a replication task using the specified parameters.',
      successDescription: 'Success',
    })
    .input(CreateReplicationTaskMessageSchema)
    .output(CreateReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteCertificate',
      description: 'Deletes the specified certificate. ',
      successDescription: 'Success',
    })
    .input(DeleteCertificateMessageSchema)
    .output(DeleteCertificateResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteConnection',
      description: 'Deletes the connection between a replication instance and an endpoint.',
      successDescription: 'Success',
    })
    .input(DeleteConnectionMessageSchema)
    .output(DeleteConnectionResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteEndpoint',
      description:
        '<p>Deletes the specified endpoint.</p> <note> <p>All tasks associated with the endpoint must be deleted before you can delete the endpoint.</p> </note> <p/>',
      successDescription: 'Success',
    })
    .input(DeleteEndpointMessageSchema)
    .output(DeleteEndpointResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteEventSubscription',
      description: ' Deletes an DMS event subscription. ',
      successDescription: 'Success',
    })
    .input(DeleteEventSubscriptionMessageSchema)
    .output(DeleteEventSubscriptionResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorCollector: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorCollector',
      description: 'Deletes the specified Fleet Advisor collector.',
      successDescription: 'Success',
    })
    .input(DeleteCollectorRequestSchema),
  postXAmzTargetAmazonDMSv20160101DeleteFleetAdvisorDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteFleetAdvisorDatabases',
      description: 'Deletes the specified Fleet Advisor collector databases.',
      successDescription: 'Success',
    })
    .input(DeleteFleetAdvisorDatabasesRequestSchema)
    .output(DeleteFleetAdvisorDatabasesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteReplicationInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationInstance',
      description:
        '<p>Deletes the specified replication instance.</p> <note> <p>You must delete any migration tasks that are associated with the replication instance before you can delete it.</p> </note> <p/>',
      successDescription: 'Success',
    })
    .input(DeleteReplicationInstanceMessageSchema)
    .output(DeleteReplicationInstanceResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteReplicationSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationSubnetGroup',
      description: 'Deletes a subnet group.',
      successDescription: 'Success',
    })
    .input(DeleteReplicationSubnetGroupMessageSchema)
    .output(DeleteReplicationSubnetGroupResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTask',
      description: 'Deletes the specified replication task.',
      successDescription: 'Success',
    })
    .input(DeleteReplicationTaskMessageSchema)
    .output(DeleteReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101DeleteReplicationTaskAssessmentRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DeleteReplicationTaskAssessmentRun',
      description:
        '<p>Deletes the record of a single premigration assessment run.</p> <p>This operation removes all metadata that DMS maintains about this assessment run. However, the operation leaves untouched all information about this assessment run that is stored in your Amazon S3 bucket.</p>',
      successDescription: 'Success',
    })
    .input(DeleteReplicationTaskAssessmentRunMessageSchema)
    .output(DeleteReplicationTaskAssessmentRunResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeAccountAttributes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeAccountAttributes',
      description:
        "<p>Lists all of the DMS attributes for a customer account. These attributes include DMS quotas for the account and a unique account identifier in a particular DMS region. DMS quotas include a list of resource quotas supported by the account, such as the number of replication instances allowed. The description for each resource quota, includes the quota name, current usage toward that quota, and the quota's maximum value. DMS uses the unique account identifier to name each artifact used by DMS in the given region.</p> <p>This command does not take any parameters.</p>",
      successDescription: 'Success',
    })
    .input(DescribeAccountAttributesMessageSchema)
    .output(DescribeAccountAttributesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeApplicableIndividualAssessments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
      description:
        '<p>Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters.</p> <p>If you specify an existing migration task, this operation provides the default individual assessments you can specify for that task. Otherwise, the specified parameters model elements of a possible migration task on which to base a premigration assessment run.</p> <p>To use these migration task modeling parameters, you must specify an existing replication instance, a source database engine, a target database engine, and a migration type. This combination of parameters potentially limits the default individual assessments available for an assessment run created for a corresponding migration task.</p> <p>If you specify no parameters, this operation provides a list of all possible individual assessments that you can specify for an assessment run. If you specify any one of the task modeling parameters, you must specify all of them or the operation cannot provide a list of individual assessments. The only parameter that you can specify alone is for an existing migration task. The specified task definition then determines the default list of individual assessments that you can specify in an assessment run for the task.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationTaskArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Amazon Resource Name (ARN) of a migration task on which you want to base the default list of individual assessments.',
              }),
          )
          .exactOptional(),
        ReplicationInstanceArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'ARN of a replication instance on which you want to base the default list of individual assessments.',
              }),
          )
          .exactOptional(),
        SourceEngineName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Name of a database engine that the specified replication instance supports as a source.',
              }),
          )
          .exactOptional(),
        TargetEngineName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'Name of a database engine that the specified replication instance supports as a target.',
              }),
          )
          .exactOptional(),
        MigrationType: z
          .intersection(
            MigrationTypeValueSchema,
            z
              .any()
              .meta({
                description:
                  'Name of the migration type that each provided individual assessment must support.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeApplicableIndividualAssessmentsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeCertificates: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeCertificates',
      description: 'Provides a description of the certificate.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters applied to the certificates described in the form of key-value pairs. Valid values are <code>certificate-arn</code> and <code>certificate-id</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeCertificatesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeConnections: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeConnections',
      description:
        'Describes the status of the connections that have been made between the replication instance and an endpoint. Connections are created when you test an endpoint.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The filters applied to the connection.</p> <p>Valid filter names: endpoint-arn | replication-instance-arn</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeConnectionsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEndpointSettings: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointSettings',
      description:
        'Returns information about the possible endpoint settings available when you create an endpoint for a specific database engine.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        EngineName: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: 'The databse engine used for your source or target endpoint.' }),
        ),
      }),
    )
    .output(DescribeEndpointSettingsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEndpointTypes: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpointTypes',
      description: 'Returns information about the type of endpoints available.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to the endpoint types.</p> <p>Valid filter names: engine-name | endpoint-type</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEndpointTypesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEndpoints: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEndpoints',
      description:
        'Returns information about the endpoints for your account in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to the endpoints.</p> <p>Valid filter names: endpoint-arn | endpoint-type | endpoint-id | engine-name</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEndpointsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEventCategories: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventCategories',
      description:
        'Lists categories for all event source types, or, if specified, for a specified source type. You can see a list of the event categories and source types in <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
      successDescription: 'Success',
    })
    .input(DescribeEventCategoriesMessageSchema)
    .output(DescribeEventCategoriesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEventSubscriptions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEventSubscriptions',
      description:
        '<p>Lists all the event subscriptions for a customer account. The description of a subscription includes <code>SubscriptionName</code>, <code>SNSTopicARN</code>, <code>CustomerID</code>, <code>SourceType</code>, <code>SourceID</code>, <code>CreationTime</code>, and <code>Status</code>. </p> <p>If you specify <code>SubscriptionName</code>, this action lists the description for that subscription.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        SubscriptionName: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The name of the DMS event subscription to be described.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to event subscriptions.</p> <p>Valid filter names: event-subscription-arn | event-subscription-id </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEventSubscriptionsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeEvents: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeEvents',
      description:
        ' Lists events for a given source identifier and source type. You can also specify a start and end time. For more information on DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> ',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        SourceIdentifier: z
          .intersection(
            StringSchema,
            z.any().meta({ description: ' The identifier of an event source.' }),
          )
          .exactOptional(),
        SourceType: z
          .intersection(
            SourceTypeSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The type of DMS resource that generates events.</p> <p>Valid values: replication-instance | replication-task</p>',
              }),
          )
          .exactOptional(),
        StartTime: z
          .intersection(
            TStampSchema,
            z.any().meta({ description: 'The start time for the events to be listed.' }),
          )
          .exactOptional(),
        EndTime: z
          .intersection(
            TStampSchema,
            z.any().meta({ description: 'The end time for the events to be listed.' }),
          )
          .exactOptional(),
        Duration: z
          .intersection(
            IntegerOptionalSchema,
            z.any().meta({ description: 'The duration of the events to be listed.' }),
          )
          .exactOptional(),
        EventCategories: z
          .intersection(
            EventCategoriesListSchema,
            z
              .any()
              .meta({
                description: "A list of event categories for the source type that you've chosen.",
              }),
          )
          .exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters applied to events. The only valid filter is <code>replication-instance-id</code>.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeEventsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorCollectors: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorCollectors',
      description: 'Returns a list of the Fleet Advisor collectors in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> If you specify any of the following filters, the output includes information for only those collectors that meet the filter criteria:</p> <ul> <li> <p> <code>collector-referenced-id</code> – The ID of the collector agent, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> <li> <p> <code>collector-name</code> – The name of the collector agent.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-collectors --filter Name="collector-referenced-id",Values="d4610ac5-e323-4ad9-bc50-eaf7249dfe9d"</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorCollectorsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorDatabases: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorDatabases',
      description: 'Returns a list of Fleet Advisor databases in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> If you specify any of the following filters, the output includes information for only those databases that meet the filter criteria: </p> <ul> <li> <p> <code>database-id</code> – The ID of the database.</p> </li> <li> <p> <code>database-name</code> – The name of the database.</p> </li> <li> <p> <code>database-engine</code> – The name of the database engine.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the database server.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the database.</p> </li> <li> <p> <code>collector-name</code> – The name of the associated Fleet Advisor collector.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-databases --filter Name="database-id",Values="45"</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorDatabasesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorLsaAnalysis: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
      description:
        'Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors. ',
      successDescription: 'Success',
    })
    .input(
      z.object({ MaxRecords: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(DescribeFleetAdvisorLsaAnalysisResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemaObjectSummary: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemaObjectSummary',
      description:
        'Provides descriptions of the schemas discovered by your Fleet Advisor collectors.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p> If you specify any of the following filters, the output includes information for only those schema objects that meet the filter criteria:</p> <ul> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>d4610ac5-e323-4ad9-bc50-eaf7249dfe9d</code>.</p> </li> </ul> <p>Example: <code>describe-fleet-advisor-schema-object-summary --filter Name="schema-id",Values="50"</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorSchemaObjectSummaryResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeFleetAdvisorSchemas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorSchemas',
      description:
        'Returns a list of schemas detected by Fleet Advisor Collectors in your account.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  "<p> If you specify any of the following filters, the output includes information for only those schemas that meet the filter criteria:</p> <ul> <li> <p> <code>complexity</code> – The schema's complexity, for example <code>Simple</code>.</p> </li> <li> <p> <code>database-id</code> – The ID of the schema's database.</p> </li> <li> <p> <code>database-ip-address</code> – The IP address of the schema's database.</p> </li> <li> <p> <code>database-name</code> – The name of the schema's database.</p> </li> <li> <p> <code>database-engine</code> – The name of the schema database's engine.</p> </li> <li> <p> <code>original-schema-name</code> – The name of the schema's database's main schema.</p> </li> <li> <p> <code>schema-id</code> – The ID of the schema, for example <code>15</code>.</p> </li> <li> <p> <code>schema-name</code> – The name of the schema.</p> </li> <li> <p> <code>server-ip-address</code> – The IP address of the schema database's server.</p> </li> </ul> <p>An example is: <code>describe-fleet-advisor-schemas --filter Name=\"schema-id\",Values=\"50\"</code> </p>",
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeFleetAdvisorSchemasResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeOrderableReplicationInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeOrderableReplicationInstances',
      description:
        'Returns information about the replication instance types that can be created in the specified region.',
      successDescription: 'Success',
    })
    .input(z.object({ MaxRecords: z.string().exactOptional(), Marker: z.string().exactOptional() }))
    .output(DescribeOrderableReplicationInstancesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribePendingMaintenanceActions: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribePendingMaintenanceActions',
      description: 'For internal use only',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationInstanceArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
          )
          .exactOptional(),
        Filters: z
          .intersection(FilterListSchema, z.any().meta({ description: '<p/>' }))
          .exactOptional(),
      }),
    )
    .output(DescribePendingMaintenanceActionsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeRecommendationLimitations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendationLimitations',
      description:
        'Returns a paginated list of limitations for recommendations of target Amazon Web Services engines.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters applied to the limitations described in the form of key-value pairs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRecommendationLimitationsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRecommendations',
      description:
        'Returns a paginated list of target engine recommendations for your source databases.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  'Filters applied to the target engine recommendations described in the form of key-value pairs.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeRecommendationsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeRefreshSchemasStatus: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
      description: 'Returns the status of the RefreshSchemas operation.',
      successDescription: 'Success',
    })
    .input(DescribeRefreshSchemasStatusMessageSchema)
    .output(DescribeRefreshSchemasStatusResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstanceTaskLogs: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstanceTaskLogs',
      description: 'Returns information about the task logs for the specified task.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationInstanceArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({ description: 'The Amazon Resource Name (ARN) of the replication instance.' }),
        ),
      }),
    )
    .output(DescribeReplicationInstanceTaskLogsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationInstances: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationInstances',
      description:
        'Returns information about replication instances for your account in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to replication instances.</p> <p>Valid filter names: replication-instance-arn | replication-instance-id | replication-instance-class | engine-version</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationInstancesResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationSubnetGroups: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationSubnetGroups',
      description: 'Returns information about the replication subnet groups.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to replication subnet groups.</p> <p>Valid filter names: replication-subnet-group-id</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationSubnetGroupsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentResults: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentResults',
      description:
        '<p>Returns the task assessment results from the Amazon S3 bucket that DMS creates in your Amazon Web Services account. This action always returns the latest results.</p> <p>For more information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationTaskArn: z
          .intersection(
            StringSchema,
            z
              .any()
              .meta({
                description:
                  'The Amazon Resource Name (ARN) string that uniquely identifies the task. When this input parameter is specified, the API returns only one result and ignore the values of the <code>MaxRecords</code> and <code>Marker</code> parameters. ',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTaskAssessmentResultsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskAssessmentRuns: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskAssessmentRuns',
      description:
        "<p>Returns a paginated list of premigration assessment runs based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, replication instances, and assessment run status values.</p> <note> <p>This operation doesn't return information about individual assessments. For this information, see the <code>DescribeReplicationTaskIndividualAssessments</code> operation. </p> </note>",
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to the premigration assessment runs described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>replication-instance-arn</code>, <code>status</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTaskAssessmentRunsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTaskIndividualAssessments: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTaskIndividualAssessments',
      description:
        '<p>Returns a paginated list of individual assessments based on filter settings.</p> <p>These filter settings can specify a combination of premigration assessment runs, migration tasks, and assessment status values.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to the individual assessments described in the form of key-value pairs.</p> <p>Valid filter names: <code>replication-task-assessment-run-arn</code>, <code>replication-task-arn</code>, <code>status</code> </p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTaskIndividualAssessmentsResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeReplicationTasks: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeReplicationTasks',
      description:
        'Returns information about replication tasks for your account in the current region.',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to replication tasks.</p> <p>Valid filter names: replication-task-arn | replication-task-id | migration-type | endpoint-arn | replication-instance-arn</p>',
              }),
          )
          .exactOptional(),
        WithoutSettings: z
          .intersection(
            BooleanOptionalSchema,
            z
              .any()
              .meta({
                description:
                  'An option to set to avoid returning information about settings. Use this to reduce overhead when setting information is too large. To use this option, choose <code>true</code>; otherwise, choose <code>false</code> (the default).',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeReplicationTasksResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeSchemas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeSchemas',
      description: '<p>Returns information about the schema for the specified endpoint.</p> <p/>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        EndpointArn: z.intersection(
          StringSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) string that uniquely identifies the endpoint.',
            }),
        ),
      }),
    )
    .output(DescribeSchemasResponseSchema),
  postXAmzTargetAmazonDMSv20160101DescribeTableStatistics: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.DescribeTableStatistics',
      description:
        '<p>Returns table statistics on the database migration task, including table name, rows inserted, rows updated, and rows deleted.</p> <p>Note that the "last updated" column the DMS console only indicates the time that DMS last updated the table statistics record for a table. It does not indicate the time of the last update to the table.</p>',
      successDescription: 'Success',
    })
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        ReplicationTaskArn: z.intersection(
          StringSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the replication task.' }),
        ),
        Filters: z
          .intersection(
            FilterListSchema,
            z
              .any()
              .meta({
                description:
                  '<p>Filters applied to table statistics.</p> <p>Valid filter names: schema-name | table-name | table-state</p> <p>A combination of filters creates an AND condition where each record matches all specified filters.</p>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeTableStatisticsResponseSchema),
  postXAmzTargetAmazonDMSv20160101ImportCertificate: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ImportCertificate',
      description: 'Uploads the specified certificate.',
      successDescription: 'Success',
    })
    .input(ImportCertificateMessageSchema)
    .output(ImportCertificateResponseSchema),
  postXAmzTargetAmazonDMSv20160101ListTagsForResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
      description:
        'Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      successDescription: 'Success',
    })
    .input(ListTagsForResourceMessageSchema)
    .output(ListTagsForResourceResponseSchema),
  postXAmzTargetAmazonDMSv20160101ModifyEndpoint: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyEndpoint',
      description:
        "<p>Modifies the specified endpoint.</p> <note> <p>For a MySQL source or target endpoint, don't explicitly specify the database using the <code>DatabaseName</code> request parameter on the <code>ModifyEndpoint</code> API call. Specifying <code>DatabaseName</code> when you modify a MySQL endpoint replicates all the task tables to this single database. For MySQL endpoints, you specify the database only when you specify the schema in the table-mapping rules of the DMS task.</p> </note>",
      successDescription: 'Success',
    })
    .input(ModifyEndpointMessageSchema)
    .output(ModifyEndpointResponseSchema),
  postXAmzTargetAmazonDMSv20160101ModifyEventSubscription: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyEventSubscription',
      description: 'Modifies an existing DMS event notification subscription. ',
      successDescription: 'Success',
    })
    .input(ModifyEventSubscriptionMessageSchema)
    .output(ModifyEventSubscriptionResponseSchema),
  postXAmzTargetAmazonDMSv20160101ModifyReplicationInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationInstance',
      description:
        '<p>Modifies the replication instance to apply new settings. You can change one or more parameters by specifying these parameters and the new values in the request.</p> <p>Some settings are applied during the maintenance window.</p> <p/>',
      successDescription: 'Success',
    })
    .input(ModifyReplicationInstanceMessageSchema)
    .output(ModifyReplicationInstanceResponseSchema),
  postXAmzTargetAmazonDMSv20160101ModifyReplicationSubnetGroup: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationSubnetGroup',
      description: 'Modifies the settings for the specified replication subnet group.',
      successDescription: 'Success',
    })
    .input(ModifyReplicationSubnetGroupMessageSchema)
    .output(ModifyReplicationSubnetGroupResponseSchema),
  postXAmzTargetAmazonDMSv20160101ModifyReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ModifyReplicationTask',
      description:
        '<p>Modifies the specified replication task.</p> <p>You can\'t modify the task endpoints. The task must be stopped before you can modify it. </p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks</a> in the <i>Database Migration Service User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(ModifyReplicationTaskMessageSchema)
    .output(ModifyReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101MoveReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.MoveReplicationTask',
      description:
        'Moves a replication task from its current replication instance to a different target replication instance using the specified parameters. The target replication instance must be created with the same or later DMS version as the current replication instance.',
      successDescription: 'Success',
    })
    .input(MoveReplicationTaskMessageSchema)
    .output(MoveReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101RebootReplicationInstance: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.RebootReplicationInstance',
      description:
        'Reboots a replication instance. Rebooting results in a momentary outage, until the replication instance becomes available again.',
      successDescription: 'Success',
    })
    .input(RebootReplicationInstanceMessageSchema)
    .output(RebootReplicationInstanceResponseSchema),
  postXAmzTargetAmazonDMSv20160101RefreshSchemas: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
      description:
        'Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.',
      successDescription: 'Success',
    })
    .input(RefreshSchemasMessageSchema)
    .output(RefreshSchemasResponseSchema),
  postXAmzTargetAmazonDMSv20160101ReloadTables: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.ReloadTables',
      description:
        '<p>Reloads the target database table with the source data. </p> <p>You can only use this operation with a task in the <code>RUNNING</code> state, otherwise the service will throw an <code>InvalidResourceStateFault</code> exception.</p>',
      successDescription: 'Success',
    })
    .input(ReloadTablesMessageSchema)
    .output(ReloadTablesResponseSchema),
  postXAmzTargetAmazonDMSv20160101RemoveTagsFromResource: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
      description:
        'Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
      successDescription: 'Success',
    })
    .input(RemoveTagsFromResourceMessageSchema)
    .output(RemoveTagsFromResourceResponseSchema),
  postXAmzTargetAmazonDMSv20160101RunFleetAdvisorLsaAnalysis: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis',
      description:
        'Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.',
      successDescription: 'Success',
    })
    .output(RunFleetAdvisorLsaAnalysisResponseSchema),
  postXAmzTargetAmazonDMSv20160101StartRecommendations: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.StartRecommendations',
      description:
        '<p>Starts the analysis of your source database to provide recommendations of target engines.</p> <p>You can create recommendations for multiple source databases using <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_BatchStartRecommendations.html">BatchStartRecommendations</a>.</p>',
      successDescription: 'Success',
    })
    .input(StartRecommendationsRequestSchema),
  postXAmzTargetAmazonDMSv20160101StartReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTask',
      description:
        '<p>Starts the replication task.</p> <p>For more information about DMS tasks, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.html">Working with Migration Tasks </a> in the <i>Database Migration Service User Guide.</i> </p>',
      successDescription: 'Success',
    })
    .input(StartReplicationTaskMessageSchema)
    .output(StartReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessment: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessment',
      description:
        '<p> Starts the replication task assessment for unsupported data types in the source database. </p> <p>You can only use this operation for a task if the following conditions are true:</p> <ul> <li> <p>The task must be in the <code>stopped</code> state.</p> </li> <li> <p>The task must have successful connections to the source and target.</p> </li> </ul> <p>If either of these conditions are not met, an <code>InvalidResourceStateFault</code> error will result. </p> <p>For information about DMS task assessments, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Tasks.AssessmentReport.html">Creating a task assessment report</a> in the <i>Database Migration Service User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(StartReplicationTaskAssessmentMessageSchema)
    .output(StartReplicationTaskAssessmentResponseSchema),
  postXAmzTargetAmazonDMSv20160101StartReplicationTaskAssessmentRun: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.StartReplicationTaskAssessmentRun',
      description:
        '<p>Starts a new premigration assessment run for one or more individual assessments of a migration task.</p> <p>The assessments that you can specify depend on the source and target database engine and the migration type defined for the given task. To run this operation, your migration task must already be created. After you run this operation, you can review the status of each individual assessment. You can also run the migration task manually after the assessment run and its individual assessments complete.</p>',
      successDescription: 'Success',
    })
    .input(StartReplicationTaskAssessmentRunMessageSchema)
    .output(StartReplicationTaskAssessmentRunResponseSchema),
  postXAmzTargetAmazonDMSv20160101StopReplicationTask: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.StopReplicationTask',
      description: 'Stops the replication task.',
      successDescription: 'Success',
    })
    .input(StopReplicationTaskMessageSchema)
    .output(StopReplicationTaskResponseSchema),
  postXAmzTargetAmazonDMSv20160101TestConnection: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.TestConnection',
      description: 'Tests the connection between the replication instance and the endpoint.',
      successDescription: 'Success',
    })
    .input(TestConnectionMessageSchema)
    .output(TestConnectionResponseSchema),
  postXAmzTargetAmazonDMSv20160101UpdateSubscriptionsToEventBridge: oc
    .route({
      method: 'POST',
      path: '/#X-Amz-Target=AmazonDMSv20160101.UpdateSubscriptionsToEventBridge',
      description:
        '<p>Migrates 10 active and enabled Amazon SNS subscriptions at a time and converts them to corresponding Amazon EventBridge rules. By default, this operation migrates subscriptions only when all your replication instance versions are 3.4.6 or higher. If any replication instances are from versions earlier than 3.4.6, the operation raises an error and tells you to upgrade these instances to version 3.4.6 or higher. To enable migration regardless of version, set the <code>Force</code> option to true. However, if you don\'t upgrade instances earlier than version 3.4.6, some types of events might not be available when you use Amazon EventBridge.</p> <p>To call this operation, make sure that you have certain permissions added to your user account. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html#CHAP_Events-migrate-to-eventbridge">Migrating event subscriptions to Amazon EventBridge</a> in the <i>Amazon Web Services Database Migration Service User Guide</i>.</p>',
      successDescription: 'Success',
    })
    .input(UpdateSubscriptionsToEventBridgeMessageSchema)
    .output(UpdateSubscriptionsToEventBridgeResponseSchema),
}
