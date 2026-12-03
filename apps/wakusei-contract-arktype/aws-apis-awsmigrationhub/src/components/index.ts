import { type } from 'arktype'

export const AssociateCreatedArtifactResultSchema = type({})

export type AssociateCreatedArtifactResultSchema = typeof AssociateCreatedArtifactResultSchema.infer

export const ProgressUpdateStreamSchema = type('string')
  .and(/[^\/:|\000-\037]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type ProgressUpdateStreamSchema = typeof ProgressUpdateStreamSchema.infer

export const MigrationTaskNameSchema = type('string')
  .and(/[^:|]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type MigrationTaskNameSchema = typeof MigrationTaskNameSchema.infer

export const CreatedArtifactNameSchema = type('string')
  .and(/arn:[a-z-]+:[a-z0-9-]+:(?:[a-z0-9-]+|):(?:[0-9]{12}|):.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type CreatedArtifactNameSchema = typeof CreatedArtifactNameSchema.infer

export const CreatedArtifactDescriptionSchema = type('string')
  .and(/^.{0,500}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type CreatedArtifactDescriptionSchema = typeof CreatedArtifactDescriptionSchema.infer

export const CreatedArtifactSchema = type({
  Name: type(CreatedArtifactNameSchema).and(
    type('unknown').describe('An ARN that uniquely identifies the result of a migration task.'),
  ),
  'Description?': type(CreatedArtifactDescriptionSchema).and(
    type('unknown').describe(
      'A description that can be free-form text to record additional detail about the artifact for clarity or for later reference.',
    ),
  ),
}).describe(
  'An ARN of the AWS cloud resource target receiving the migration (e.g., AMI, EC2 instance, RDS instance, etc.).',
)

export type CreatedArtifactSchema = typeof CreatedArtifactSchema.infer

export const DryRunSchema = type('boolean')

export type DryRunSchema = typeof DryRunSchema.infer

export const AssociateCreatedArtifactRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  CreatedArtifact: type(CreatedArtifactSchema).and(
    type('unknown').describe(
      'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.) ',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type AssociateCreatedArtifactRequestSchema =
  typeof AssociateCreatedArtifactRequestSchema.infer

export const AccessDeniedExceptionSchema = type('unknown')

export type AccessDeniedExceptionSchema = typeof AccessDeniedExceptionSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingExceptionSchema = typeof ThrottlingExceptionSchema.infer

export const InternalServerErrorSchema = type('unknown')

export type InternalServerErrorSchema = typeof InternalServerErrorSchema.infer

export const ServiceUnavailableExceptionSchema = type('unknown')

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const DryRunOperationSchema = type('unknown')

export type DryRunOperationSchema = typeof DryRunOperationSchema.infer

export const UnauthorizedOperationSchema = type('unknown')

export type UnauthorizedOperationSchema = typeof UnauthorizedOperationSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputExceptionSchema = typeof InvalidInputExceptionSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundExceptionSchema = typeof ResourceNotFoundExceptionSchema.infer

export const HomeRegionNotSetExceptionSchema = type('unknown')

export type HomeRegionNotSetExceptionSchema = typeof HomeRegionNotSetExceptionSchema.infer

export const AssociateDiscoveredResourceResultSchema = type({})

export type AssociateDiscoveredResourceResultSchema =
  typeof AssociateDiscoveredResourceResultSchema.infer

export const ConfigurationIdSchema = type('string')
  .and(/^.{1,1600}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ConfigurationIdSchema = typeof ConfigurationIdSchema.infer

export const DiscoveredResourceDescriptionSchema = type('string')
  .and(/^.{0,500}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type DiscoveredResourceDescriptionSchema = typeof DiscoveredResourceDescriptionSchema.infer

export const DiscoveredResourceSchema = type({
  ConfigurationId: type(ConfigurationIdSchema).and(
    type('unknown').describe(
      'The configurationId in Application Discovery Service that uniquely identifies the on-premise resource.',
    ),
  ),
  'Description?': type(DiscoveredResourceDescriptionSchema).and(
    type('unknown').describe(
      'A description that can be free-form text to record additional detail about the discovered resource for clarity or later reference.',
    ),
  ),
}).describe('Object representing the on-premises resource being migrated.')

export type DiscoveredResourceSchema = typeof DiscoveredResourceSchema.infer

export const AssociateDiscoveredResourceRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream.'),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  DiscoveredResource: type(DiscoveredResourceSchema).and(
    type('unknown').describe('Object representing a Resource.'),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type AssociateDiscoveredResourceRequestSchema =
  typeof AssociateDiscoveredResourceRequestSchema.infer

export const PolicyErrorExceptionSchema = type('unknown')

export type PolicyErrorExceptionSchema = typeof PolicyErrorExceptionSchema.infer

export const CreateProgressUpdateStreamResultSchema = type({})

export type CreateProgressUpdateStreamResultSchema =
  typeof CreateProgressUpdateStreamResultSchema.infer

export const CreateProgressUpdateStreamRequestSchema = type({
  ProgressUpdateStreamName: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe(
      'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type CreateProgressUpdateStreamRequestSchema =
  typeof CreateProgressUpdateStreamRequestSchema.infer

export const DeleteProgressUpdateStreamResultSchema = type({})

export type DeleteProgressUpdateStreamResultSchema =
  typeof DeleteProgressUpdateStreamResultSchema.infer

export const DeleteProgressUpdateStreamRequestSchema = type({
  ProgressUpdateStreamName: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe(
      'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type DeleteProgressUpdateStreamRequestSchema =
  typeof DeleteProgressUpdateStreamRequestSchema.infer

export const ApplicationStatusSchema = type("'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'")

export type ApplicationStatusSchema = typeof ApplicationStatusSchema.infer

export const UpdateDateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type UpdateDateTimeSchema = typeof UpdateDateTimeSchema.infer

export const DescribeApplicationStateResultSchema = type({
  'ApplicationStatus?': type(ApplicationStatusSchema).and(
    type('unknown').describe('Status of the application - Not Started, In-Progress, Complete.'),
  ),
  'LastUpdatedTime?': type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the application status was last updated.'),
  ),
})

export type DescribeApplicationStateResultSchema = typeof DescribeApplicationStateResultSchema.infer

export const ApplicationIdSchema = type('string')
  .and(/^.{1,1600}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ApplicationIdSchema = typeof ApplicationIdSchema.infer

export const DescribeApplicationStateRequestSchema = type({
  ApplicationId: type(ApplicationIdSchema).and(
    type('unknown').describe(
      'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
    ),
  ),
})

export type DescribeApplicationStateRequestSchema =
  typeof DescribeApplicationStateRequestSchema.infer

export const StatusSchema = type("'NOT_STARTED' | 'IN_PROGRESS' | 'FAILED' | 'COMPLETED'")

export type StatusSchema = typeof StatusSchema.infer

export const StatusDetailSchema = type('string')
  .and(/^.{0,500}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))

export type StatusDetailSchema = typeof StatusDetailSchema.infer

export const ProgressPercentSchema = type('number.integer >= 0 & number.integer <= 100')

export type ProgressPercentSchema = typeof ProgressPercentSchema.infer

export const TaskSchema = type({
  Status: type(StatusSchema).and(
    type('unknown').describe('Status of the task - Not Started, In-Progress, Complete.'),
  ),
  'StatusDetail?': type(StatusDetailSchema).and(
    type('unknown').describe(
      'Details of task status as notified by a migration tool. A tool might use this field to provide clarifying information about the status that is unique to that tool or that explains an error state.',
    ),
  ),
  'ProgressPercent?': type(ProgressPercentSchema).and(
    type('unknown').describe('Indication of the percentage completion of the task.'),
  ),
}).describe('Task object encapsulating task information.')

export type TaskSchema = typeof TaskSchema.infer

export const ResourceAttributeTypeSchema = type(
  "'IPV4_ADDRESS' | 'IPV6_ADDRESS' | 'MAC_ADDRESS' | 'FQDN' | 'VM_MANAGER_ID' | 'VM_MANAGED_OBJECT_REFERENCE' | 'VM_NAME' | 'VM_PATH' | 'BIOS_ID' | 'MOTHERBOARD_SERIAL_NUMBER'",
)

export type ResourceAttributeTypeSchema = typeof ResourceAttributeTypeSchema.infer

export const ResourceAttributeValueSchema = type('string')
  .and(/^.{1,256}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ResourceAttributeValueSchema = typeof ResourceAttributeValueSchema.infer

export const ResourceAttributeSchema = type({
  Type: type(ResourceAttributeTypeSchema).and(type('unknown').describe('Type of resource.')),
  Value: type(ResourceAttributeValueSchema).and(
    type('unknown').describe('Value of the resource type.'),
  ),
}).describe(
  '<p>Attribute associated with a resource.</p> <p>Note the corresponding format required per type listed below:</p> <dl> <dt>IPV4</dt> <dd> <p> <code>x.x.x.x</code> </p> <p> <i>where x is an integer in the range [0,255]</i> </p> </dd> <dt>IPV6</dt> <dd> <p> <code>y : y : y : y : y : y : y : y</code> </p> <p> <i>where y is a hexadecimal between 0 and FFFF. [0, FFFF]</i> </p> </dd> <dt>MAC_ADDRESS</dt> <dd> <p> <code>^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$</code> </p> </dd> <dt>FQDN</dt> <dd> <p> <code>^[^&lt;&gt;{}\\\\\\\\/?,=\\\\p{Cntrl}]{1,256}$</code> </p> </dd> </dl>',
)

export type ResourceAttributeSchema = typeof ResourceAttributeSchema.infer

export const LatestResourceAttributeListSchema = type(type(ResourceAttributeSchema).array()).and(
  type('0 <= unknown[] <= 100'),
)

export type LatestResourceAttributeListSchema = typeof LatestResourceAttributeListSchema.infer

export const MigrationTaskSchema = type({
  'ProgressUpdateStream?': type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('A name that identifies the vendor of the migration tool being used.'),
  ),
  'MigrationTaskName?': type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'Task?': type(TaskSchema).and(
    type('unknown').describe('Task object encapsulating task information.'),
  ),
  'UpdateDateTime?': type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the task was gathered.'),
  ),
  'ResourceAttributeList?': type(LatestResourceAttributeListSchema).and(
    type('unknown').describe(
      'Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.',
    ),
  ),
}).describe('Represents a migration task in a migration tool.')

export type MigrationTaskSchema = typeof MigrationTaskSchema.infer

export const DescribeMigrationTaskResultSchema = type({
  'MigrationTask?': type(MigrationTaskSchema).and(
    type('unknown').describe('Object encapsulating information about the migration task.'),
  ),
})

export type DescribeMigrationTaskResultSchema = typeof DescribeMigrationTaskResultSchema.infer

export const DescribeMigrationTaskRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
    ),
  ),
})

export type DescribeMigrationTaskRequestSchema = typeof DescribeMigrationTaskRequestSchema.infer

export const DisassociateCreatedArtifactResultSchema = type({})

export type DisassociateCreatedArtifactResultSchema =
  typeof DisassociateCreatedArtifactResultSchema.infer

export const DisassociateCreatedArtifactRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task to be disassociated with the artifact. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  CreatedArtifactName: type(CreatedArtifactNameSchema).and(
    type('unknown').describe(
      'An ARN of the AWS resource related to the migration (e.g., AMI, EC2 instance, RDS instance, etc.)',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type DisassociateCreatedArtifactRequestSchema =
  typeof DisassociateCreatedArtifactRequestSchema.infer

export const DisassociateDiscoveredResourceResultSchema = type({})

export type DisassociateDiscoveredResourceResultSchema =
  typeof DisassociateDiscoveredResourceResultSchema.infer

export const DisassociateDiscoveredResourceRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream.'),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'The identifier given to the MigrationTask. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  ConfigurationId: type(ConfigurationIdSchema).and(
    type('unknown').describe(
      'ConfigurationId of the Application Discovery Service resource to be disassociated.',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type DisassociateDiscoveredResourceRequestSchema =
  typeof DisassociateDiscoveredResourceRequestSchema.infer

export const ImportMigrationTaskResultSchema = type({})

export type ImportMigrationTaskResultSchema = typeof ImportMigrationTaskResultSchema.infer

export const ImportMigrationTaskRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. &gt;'),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type ImportMigrationTaskRequestSchema = typeof ImportMigrationTaskRequestSchema.infer

export const ApplicationStateSchema = type({
  'ApplicationId?': type(ApplicationIdSchema).and(
    type('unknown').describe(
      'The configurationId from the Application Discovery Service that uniquely identifies an application.',
    ),
  ),
  'ApplicationStatus?': type(ApplicationStatusSchema).and(
    type('unknown').describe('The current status of an application.'),
  ),
  'LastUpdatedTime?': type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the application status was last updated.'),
  ),
}).describe(
  'The state of an application discovered through Migration Hub import, the AWS Agentless Discovery Connector, or the AWS Application Discovery Agent.',
)

export type ApplicationStateSchema = typeof ApplicationStateSchema.infer

export const ApplicationStateListSchema = type(type(ApplicationStateSchema).array()).and(
  type('0 <= unknown[] <= 1000'),
)

export type ApplicationStateListSchema = typeof ApplicationStateListSchema.infer

export const TokenSchema = type('string')
  .and(/^[a-zA-Z0-9\/\+\=]{0,2048}$/)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type TokenSchema = typeof TokenSchema.infer

export const ListApplicationStatesResultSchema = type({
  'ApplicationStateList?': type(ApplicationStateListSchema).and(
    type('unknown').describe('A list of Applications that exist in Application Discovery Service.'),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
})

export type ListApplicationStatesResultSchema = typeof ListApplicationStatesResultSchema.infer

export const ApplicationIdsSchema = type(type(ApplicationIdSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ApplicationIdsSchema = typeof ApplicationIdsSchema.infer

export const MaxResultsSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListApplicationStatesRequestSchema = type({
  'ApplicationIds?': type(ApplicationIdsSchema).and(
    type('unknown').describe(
      'The configurationIds from the Application Discovery Service that uniquely identifies your applications.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Maximum number of results to be returned per page.'),
  ),
})

export type ListApplicationStatesRequestSchema = typeof ListApplicationStatesRequestSchema.infer

export const CreatedArtifactListSchema = type(CreatedArtifactSchema).array()

export type CreatedArtifactListSchema = typeof CreatedArtifactListSchema.infer

export const ListCreatedArtifactsResultSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are more created artifacts than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
    ),
  ),
  'CreatedArtifactList?': type(CreatedArtifactListSchema).and(
    type('unknown').describe(
      'List of created artifacts up to the maximum number of results specified in the request.',
    ),
  ),
})

export type ListCreatedArtifactsResultSchema = typeof ListCreatedArtifactsResultSchema.infer

export const MaxResultsCreatedArtifactsSchema = type('number.integer >= 1 & number.integer <= 10')

export type MaxResultsCreatedArtifactsSchema = typeof MaxResultsCreatedArtifactsSchema.infer

export const ListCreatedArtifactsRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsCreatedArtifactsSchema).and(
    type('unknown').describe('Maximum number of results to be returned per page.'),
  ),
})

export type ListCreatedArtifactsRequestSchema = typeof ListCreatedArtifactsRequestSchema.infer

export const DiscoveredResourceListSchema = type(DiscoveredResourceSchema).array()

export type DiscoveredResourceListSchema = typeof DiscoveredResourceListSchema.infer

export const ListDiscoveredResourcesResultSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are more discovered resources than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
    ),
  ),
  'DiscoveredResourceList?': type(DiscoveredResourceListSchema).and(
    type('unknown').describe(
      'Returned list of discovered resources associated with the given MigrationTask.',
    ),
  ),
})

export type ListDiscoveredResourcesResultSchema = typeof ListDiscoveredResourcesResultSchema.infer

export const MaxResultsResourcesSchema = type('number.integer >= 1 & number.integer <= 10')

export type MaxResultsResourcesSchema = typeof MaxResultsResourcesSchema.infer

export const ListDiscoveredResourcesRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream.'),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'The name of the MigrationTask. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsResourcesSchema).and(
    type('unknown').describe('The maximum number of results returned per page.'),
  ),
})

export type ListDiscoveredResourcesRequestSchema = typeof ListDiscoveredResourcesRequestSchema.infer

export const MigrationTaskSummarySchema = type({
  'ProgressUpdateStream?': type(ProgressUpdateStreamSchema).and(
    type('unknown').describe(
      'An AWS resource used for access control. It should uniquely identify the migration tool as it is used for all updates made by the tool.',
    ),
  ),
  'MigrationTaskName?': type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  'Status?': type(StatusSchema).and(type('unknown').describe('Status of the task.')),
  'ProgressPercent?': type(ProgressPercentSchema).and(
    type('unknown').describe('Indication of the percentage completion of the task.'),
  ),
  'StatusDetail?': type(StatusDetailSchema).and(
    type('unknown').describe(
      'Detail information of what is being done within the overall status state.',
    ),
  ),
  'UpdateDateTime?': type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the task was gathered.'),
  ),
}).describe(
  'MigrationTaskSummary includes <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and <code>UpdateDateTime</code> for each task.',
)

export type MigrationTaskSummarySchema = typeof MigrationTaskSummarySchema.infer

export const MigrationTaskSummaryListSchema = type(MigrationTaskSummarySchema).array()

export type MigrationTaskSummaryListSchema = typeof MigrationTaskSummaryListSchema.infer

export const ListMigrationTasksResultSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are more migration tasks than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
    ),
  ),
  'MigrationTaskSummaryList?': type(MigrationTaskSummaryListSchema).and(
    type('unknown').describe(
      "Lists the migration task's summary which includes: <code>MigrationTaskName</code>, <code>ProgressPercent</code>, <code>ProgressUpdateStream</code>, <code>Status</code>, and the <code>UpdateDateTime</code> for each task.",
    ),
  ),
})

export type ListMigrationTasksResultSchema = typeof ListMigrationTasksResultSchema.infer

export const ResourceNameSchema = type('string')
  .and(/^.{1,1600}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const ListMigrationTasksRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Value to specify how many results are returned per page.'),
  ),
  'ResourceName?': type(ResourceNameSchema).and(
    type('unknown').describe('Filter migration tasks by discovered resource name.'),
  ),
})

export type ListMigrationTasksRequestSchema = typeof ListMigrationTasksRequestSchema.infer

export const ProgressUpdateStreamSummarySchema = type({
  'ProgressUpdateStreamName?': type(ProgressUpdateStreamSchema).and(
    type('unknown').describe(
      'The name of the ProgressUpdateStream. <i>Do not store personal data in this field.</i> ',
    ),
  ),
}).describe(
  'Summary of the AWS resource used for access control that is implicitly linked to your AWS account.',
)

export type ProgressUpdateStreamSummarySchema = typeof ProgressUpdateStreamSummarySchema.infer

export const ProgressUpdateStreamSummaryListSchema = type(ProgressUpdateStreamSummarySchema).array()

export type ProgressUpdateStreamSummaryListSchema =
  typeof ProgressUpdateStreamSummaryListSchema.infer

export const ListProgressUpdateStreamsResultSchema = type({
  'ProgressUpdateStreamSummaryList?': type(ProgressUpdateStreamSummaryListSchema).and(
    type('unknown').describe(
      'List of progress update streams up to the max number of results passed in the input.',
    ),
  ),
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If there are more streams created than the max result, return the next token to be passed to the next call as a bookmark of where to start from.',
    ),
  ),
})

export type ListProgressUpdateStreamsResultSchema =
  typeof ListProgressUpdateStreamsResultSchema.infer

export const ListProgressUpdateStreamsRequestSchema = type({
  'NextToken?': type(TokenSchema).and(
    type('unknown').describe(
      'If a <code>NextToken</code> was returned by a previous call, there are more results available. To retrieve the next page of results, make the call again using the returned token in <code>NextToken</code>.',
    ),
  ),
  'MaxResults?': type(MaxResultsSchema).and(
    type('unknown').describe('Filter to limit the maximum number of results to list per page.'),
  ),
})

export type ListProgressUpdateStreamsRequestSchema =
  typeof ListProgressUpdateStreamsRequestSchema.infer

export const NotifyApplicationStateResultSchema = type({})

export type NotifyApplicationStateResultSchema = typeof NotifyApplicationStateResultSchema.infer

export const NotifyApplicationStateRequestSchema = type({
  ApplicationId: type(ApplicationIdSchema).and(
    type('unknown').describe(
      'The configurationId in Application Discovery Service that uniquely identifies the grouped application.',
    ),
  ),
  Status: type(ApplicationStatusSchema).and(
    type('unknown').describe('Status of the application - Not Started, In-Progress, Complete.'),
  ),
  'UpdateDateTime?': type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the application state changed.'),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type NotifyApplicationStateRequestSchema = typeof NotifyApplicationStateRequestSchema.infer

export const NotifyMigrationTaskStateResultSchema = type({})

export type NotifyMigrationTaskStateResultSchema = typeof NotifyMigrationTaskStateResultSchema.infer

export const NextUpdateSecondsSchema = type('number.integer >= 0')

export type NextUpdateSecondsSchema = typeof NextUpdateSecondsSchema.infer

export const NotifyMigrationTaskStateRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  Task: type(TaskSchema).and(
    type('unknown').describe("Information about the task's progress and status."),
  ),
  UpdateDateTime: type(UpdateDateTimeSchema).and(
    type('unknown').describe('The timestamp when the task was gathered.'),
  ),
  NextUpdateSeconds: type(NextUpdateSecondsSchema).and(
    type('unknown').describe(
      'Number of seconds after the UpdateDateTime within which the Migration Hub can expect an update. If Migration Hub does not receive an update within the specified interval, then the migration task will be considered stale.',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type NotifyMigrationTaskStateRequestSchema =
  typeof NotifyMigrationTaskStateRequestSchema.infer

export const PutResourceAttributesResultSchema = type({})

export type PutResourceAttributesResultSchema = typeof PutResourceAttributesResultSchema.infer

export const ResourceAttributeListSchema = type(type(ResourceAttributeSchema).array()).and(
  type('1 <= unknown[] <= 100'),
)

export type ResourceAttributeListSchema = typeof ResourceAttributeListSchema.infer

export const PutResourceAttributesRequestSchema = type({
  ProgressUpdateStream: type(ProgressUpdateStreamSchema).and(
    type('unknown').describe('The name of the ProgressUpdateStream. '),
  ),
  MigrationTaskName: type(MigrationTaskNameSchema).and(
    type('unknown').describe(
      'Unique identifier that references the migration task. <i>Do not store personal data in this field.</i> ',
    ),
  ),
  ResourceAttributeList: type(ResourceAttributeListSchema).and(
    type('unknown').describe(
      '<p>Information about the resource that is being migrated. This data will be used to map the task to a resource in the Application Discovery Service repository.</p> <note> <p>Takes the object array of <code>ResourceAttribute</code> where the <code>Type</code> field is reserved for the following values: <code>IPV4_ADDRESS | IPV6_ADDRESS | MAC_ADDRESS | FQDN | VM_MANAGER_ID | VM_MANAGED_OBJECT_REFERENCE | VM_NAME | VM_PATH | BIOS_ID | MOTHERBOARD_SERIAL_NUMBER</code> where the identifying value can be a string up to 256 characters.</p> </note> <important> <ul> <li> <p>If any "VM" related value is set for a <code>ResourceAttribute</code> object, it is required that <code>VM_MANAGER_ID</code>, as a minimum, is always set. If <code>VM_MANAGER_ID</code> is not set, then all "VM" fields will be discarded and "VM" fields will not be used for matching the migration task to a server in Application Discovery Service repository. See the <a href="https://docs.aws.amazon.com/migrationhub/latest/ug/API_PutResourceAttributes.html#API_PutResourceAttributes_Examples">Example</a> section below for a use case of specifying "VM" related values.</p> </li> <li> <p> If a server you are trying to match has multiple IP or MAC addresses, you should provide as many as you know in separate type/value pairs passed to the <code>ResourceAttributeList</code> parameter to maximize the chances of matching.</p> </li> </ul> </important>',
    ),
  ),
  'DryRun?': type(DryRunSchema).and(
    type('unknown').describe(
      'Optional boolean flag to indicate whether any effect should take place. Used to test if the caller has permission to make the call.',
    ),
  ),
})

export type PutResourceAttributesRequestSchema = typeof PutResourceAttributesRequestSchema.infer
