import { type } from 'arktype'

export const ProjectNameSchema = type('string').describe(' Name of the project. ')

export type ProjectNameSchema = typeof ProjectNameSchema.infer

export const ProjectIdSchema = type('string').describe(' Unique project identifier. ')

export type ProjectIdSchema = typeof ProjectIdSchema.infer

export const ProjectRegionSchema = type('string').describe(
  ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
)

export type ProjectRegionSchema = typeof ProjectRegionSchema.infer

export const ProjectStateSchema = type("'NORMAL' | 'SYNCING' | 'IMPORTING'").describe(
  ' Synchronization state for a project. ',
)

export type ProjectStateSchema = typeof ProjectStateSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type DateSchema = typeof DateSchema.infer

export const ConsoleUrlSchema = type('string')

export type ConsoleUrlSchema = typeof ConsoleUrlSchema.infer

export const ResourceTypeSchema = type('string').describe(
  ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
)

export type ResourceTypeSchema = typeof ResourceTypeSchema.infer

export const ResourceNameSchema = type('string').describe(
  ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
)

export type ResourceNameSchema = typeof ResourceNameSchema.infer

export const ResourceArnSchema = type('string').describe(
  ' AWS resource name which uniquely identifies the resource in AWS systems. ',
)

export type ResourceArnSchema = typeof ResourceArnSchema.infer

export const FeatureSchema = type('string').describe(
  ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
)

export type FeatureSchema = typeof FeatureSchema.infer

export const AttributeValueSchema = type('string').describe(
  ' Value part of key-value attribute pairs. ',
)

export type AttributeValueSchema = typeof AttributeValueSchema.infer

export const AttributesSchema = type({ '[string]': AttributeValueSchema }).describe(
  ' Key-value attribute pairs. ',
)

export type AttributesSchema = typeof AttributesSchema.infer

export const ResourceSchema = type({
  'type?': ResourceTypeSchema,
  'name?': ResourceNameSchema,
  'arn?': ResourceArnSchema,
  'feature?': FeatureSchema,
  'attributes?': AttributesSchema,
}).describe(' Information about an instance of an AWS resource associated with a project. ')

export type ResourceSchema = typeof ResourceSchema.infer

export const ResourcesSchema = type(ResourceSchema)
  .array()
  .describe(' List of AWS resources associated with a project. ')

export type ResourcesSchema = typeof ResourcesSchema.infer

export const ProjectDetailsSchema = type({
  'name?': ProjectNameSchema,
  'projectId?': ProjectIdSchema,
  'region?': ProjectRegionSchema,
  'state?': ProjectStateSchema,
  'createdDate?': type(DateSchema).and(type('unknown').describe(' Date the project was created. ')),
  'lastUpdatedDate?': type(DateSchema).and(
    type('unknown').describe(' Date of the last modification of the project. '),
  ),
  'consoleUrl?': type(ConsoleUrlSchema).and(
    type('unknown').describe(' Website URL for this project in the AWS Mobile Hub console. '),
  ),
  'resources?': ResourcesSchema,
}).describe(' Detailed information about an AWS Mobile Hub project. ')

export type ProjectDetailsSchema = typeof ProjectDetailsSchema.infer

export const CreateProjectResultSchema = type({
  'details?': type(ProjectDetailsSchema).and(
    type('unknown').describe(' Detailed information about the created AWS Mobile Hub project. '),
  ),
}).describe(' Result structure used in response to a request to create a project. ')

export type CreateProjectResultSchema = typeof CreateProjectResultSchema.infer

export const ErrorMessageSchema = type('string').describe(' The Exception Error Message. ')

export type ErrorMessageSchema = typeof ErrorMessageSchema.infer

export const InternalFailureExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
)

export type InternalFailureExceptionSchema = typeof InternalFailureExceptionSchema.infer

export const ServiceUnavailableExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' The service is temporarily unavailable. The request should be retried after some time delay. ',
)

export type ServiceUnavailableExceptionSchema = typeof ServiceUnavailableExceptionSchema.infer

export const UnauthorizedExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' Credentials of the caller are insufficient to authorize the request. ',
)

export type UnauthorizedExceptionSchema = typeof UnauthorizedExceptionSchema.infer

export const TooManyRequestsExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
)

export type TooManyRequestsExceptionSchema = typeof TooManyRequestsExceptionSchema.infer

export const BadRequestExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
)

export type BadRequestExceptionSchema = typeof BadRequestExceptionSchema.infer

export const NotFoundExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' No entity can be found with the specified identifier. ',
)

export type NotFoundExceptionSchema = typeof NotFoundExceptionSchema.infer

export const LimitExceededExceptionSchema = type({ 'message?': ErrorMessageSchema }).describe(
  ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
)

export type LimitExceededExceptionSchema = typeof LimitExceededExceptionSchema.infer

export const DeleteProjectResultSchema = type({
  'deletedResources?': type(ResourcesSchema).and(
    type('unknown').describe(' Resources which were deleted. '),
  ),
  'orphanedResources?': type(ResourcesSchema).and(
    type('unknown').describe(
      ' Resources which were not deleted, due to a risk of losing potentially important data or files. ',
    ),
  ),
}).describe(' Result structure used in response to request to delete a project. ')

export type DeleteProjectResultSchema = typeof DeleteProjectResultSchema.infer

export const BundleIdSchema = type('string').describe(' Unique bundle identifier. ')

export type BundleIdSchema = typeof BundleIdSchema.infer

export const BundleTitleSchema = type('string').describe(' Title of the download bundle. ')

export type BundleTitleSchema = typeof BundleTitleSchema.infer

export const BundleVersionSchema = type('string').describe(' Version of the download bundle. ')

export type BundleVersionSchema = typeof BundleVersionSchema.infer

export const BundleDescriptionSchema = type('string').describe(
  ' Description of the download bundle. ',
)

export type BundleDescriptionSchema = typeof BundleDescriptionSchema.infer

export const IconUrlSchema = type('string').describe(' Icon for the download bundle. ')

export type IconUrlSchema = typeof IconUrlSchema.infer

export const PlatformSchema = type(
  "'OSX' | 'WINDOWS' | 'LINUX' | 'OBJC' | 'SWIFT' | 'ANDROID' | 'JAVASCRIPT'",
).describe(' Developer desktop or target mobile app or website platform. ')

export type PlatformSchema = typeof PlatformSchema.infer

export const PlatformsSchema = type(PlatformSchema)
  .array()
  .describe(' Developer desktop or mobile app or website platforms. ')

export type PlatformsSchema = typeof PlatformsSchema.infer

export const BundleDetailsSchema = type({
  'bundleId?': BundleIdSchema,
  'title?': BundleTitleSchema,
  'version?': BundleVersionSchema,
  'description?': BundleDescriptionSchema,
  'iconUrl?': IconUrlSchema,
  'availablePlatforms?': PlatformsSchema,
}).describe(' The details of the bundle. ')

export type BundleDetailsSchema = typeof BundleDetailsSchema.infer

export const DescribeBundleResultSchema = type({
  'details?': type(BundleDetailsSchema).and(
    type('unknown').describe(' The details of the bundle. '),
  ),
}).describe(' Result structure contains the details of the bundle. ')

export type DescribeBundleResultSchema = typeof DescribeBundleResultSchema.infer

export const DescribeProjectResultSchema = type({ 'details?': ProjectDetailsSchema }).describe(
  ' Result structure used for requests of project details. ',
)

export type DescribeProjectResultSchema = typeof DescribeProjectResultSchema.infer

export const DownloadUrlSchema = type('string').describe(' The download Url. ')

export type DownloadUrlSchema = typeof DownloadUrlSchema.infer

export const ExportBundleResultSchema = type({
  'downloadUrl?': type(DownloadUrlSchema).and(
    type('unknown').describe(
      ' URL which contains the custom-generated SDK and tool packages used to integrate the client mobile app or web app with the AWS resources created by the AWS Mobile Hub project. ',
    ),
  ),
}).describe(
  ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
)

export type ExportBundleResultSchema = typeof ExportBundleResultSchema.infer

export const ShareUrlSchema = type('string').describe(
  ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
)

export type ShareUrlSchema = typeof ShareUrlSchema.infer

export const SnapshotIdSchema = type('string').describe(
  ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
)

export type SnapshotIdSchema = typeof SnapshotIdSchema.infer

export const ExportProjectResultSchema = type({
  'downloadUrl?': type(DownloadUrlSchema).and(
    type('unknown').describe(
      ' URL which can be used to download the exported project configuation file(s). ',
    ),
  ),
  'shareUrl?': type(ShareUrlSchema).and(
    type('unknown').describe(
      ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
    ),
  ),
  'snapshotId?': type(SnapshotIdSchema).and(
    type('unknown').describe(
      ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
    ),
  ),
}).describe(' Result structure used for requests to export project configuration details. ')

export type ExportProjectResultSchema = typeof ExportProjectResultSchema.infer

export const BundleListSchema = type(BundleDetailsSchema).array().describe(' A list of bundles. ')

export type BundleListSchema = typeof BundleListSchema.infer

export const NextTokenSchema = type('string').describe(
  ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
)

export type NextTokenSchema = typeof NextTokenSchema.infer

export const ListBundlesResultSchema = type({
  'bundleList?': type(BundleListSchema).and(type('unknown').describe(' A list of bundles. ')),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      ' Pagination token. If non-null pagination token is returned in a result, then pass its value in another request to fetch more entries. ',
    ),
  ),
}).describe(' Result structure contains a list of all available bundles with details. ')

export type ListBundlesResultSchema = typeof ListBundlesResultSchema.infer

export const ProjectSummarySchema = type({
  'name?': type(ProjectNameSchema).and(type('unknown').describe(' Name of the project. ')),
  'projectId?': type(ProjectIdSchema).and(type('unknown').describe(' Unique project identifier. ')),
}).describe(' Summary information about an AWS Mobile Hub project. ')

export type ProjectSummarySchema = typeof ProjectSummarySchema.infer

export const ProjectSummariesSchema = type(ProjectSummarySchema)
  .array()
  .describe(' List of projects. ')

export type ProjectSummariesSchema = typeof ProjectSummariesSchema.infer

export const ListProjectsResultSchema = type({
  'projects?': ProjectSummariesSchema,
  'nextToken?': NextTokenSchema,
}).describe(' Result structure used for requests to list projects in AWS Mobile Hub. ')

export type ListProjectsResultSchema = typeof ListProjectsResultSchema.infer

export const UpdateProjectResultSchema = type({
  'details?': type(ProjectDetailsSchema).and(
    type('unknown').describe(' Detailed information about the updated AWS Mobile Hub project. '),
  ),
}).describe(' Result structure used for requests to updated project configuration. ')

export type UpdateProjectResultSchema = typeof UpdateProjectResultSchema.infer

export const AccountActionRequiredExceptionSchema = type({
  'message?': ErrorMessageSchema,
}).describe(' Account Action is required in order to continue the request. ')

export type AccountActionRequiredExceptionSchema = typeof AccountActionRequiredExceptionSchema.infer

export const AttributeKeySchema = type('string').describe(
  ' Key part of key-value attribute pairs. ',
)

export type AttributeKeySchema = typeof AttributeKeySchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const ContentsSchema = type('string').describe(' Binary file data. ')

export type ContentsSchema = typeof ContentsSchema.infer

export const CreateProjectRequestSchema = type({
  'contents?': type(ContentsSchema).and(
    type('unknown').describe(
      ' ZIP or YAML file which contains configuration settings to be used when creating the project. This may be the contents of the file downloaded from the URL provided in an export project operation. ',
    ),
  ),
}).describe(' Request structure used to request a project be created. ')

export type CreateProjectRequestSchema = typeof CreateProjectRequestSchema.infer

export const DeleteProjectRequestSchema = type({}).describe(
  ' Request structure used to request a project be deleted. ',
)

export type DeleteProjectRequestSchema = typeof DeleteProjectRequestSchema.infer

export const DescribeBundleRequestSchema = type({}).describe(
  ' Request structure to request the details of a specific bundle. ',
)

export type DescribeBundleRequestSchema = typeof DescribeBundleRequestSchema.infer

export const DescribeProjectRequestSchema = type({}).describe(
  ' Request structure used to request details about a project. ',
)

export type DescribeProjectRequestSchema = typeof DescribeProjectRequestSchema.infer

export const ExportBundleRequestSchema = type({}).describe(
  ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
)

export type ExportBundleRequestSchema = typeof ExportBundleRequestSchema.infer

export const ExportProjectRequestSchema = type({}).describe(
  ' Request structure used in requests to export project configuration details. ',
)

export type ExportProjectRequestSchema = typeof ExportProjectRequestSchema.infer

export const MaxResultsSchema = type('number.integer').describe(
  ' Maximum number of records to list in a single response. ',
)

export type MaxResultsSchema = typeof MaxResultsSchema.infer

export const ListBundlesRequestSchema = type({}).describe(
  ' Request structure to request all available bundles. ',
)

export type ListBundlesRequestSchema = typeof ListBundlesRequestSchema.infer

export const ListProjectsRequestSchema = type({}).describe(
  ' Request structure used to request projects list in AWS Mobile Hub. ',
)

export type ListProjectsRequestSchema = typeof ListProjectsRequestSchema.infer

export const UpdateProjectRequestSchema = type({
  'contents?': type(ContentsSchema).and(
    type('unknown').describe(
      ' ZIP or YAML file which contains project configuration to be updated. This should be the contents of the file downloaded from the URL provided in an export project operation. ',
    ),
  ),
}).describe(' Request structure used for requests to update project configuration. ')

export type UpdateProjectRequestSchema = typeof UpdateProjectRequestSchema.infer
