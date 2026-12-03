import * as z from 'zod'

export const ProjectNameSchema = z.string().meta({ description: ' Name of the project. ' })

export type ProjectNameSchema = z.infer<typeof ProjectNameSchema>

export const ProjectIdSchema = z.string().meta({ description: ' Unique project identifier. ' })

export type ProjectIdSchema = z.infer<typeof ProjectIdSchema>

export const ProjectRegionSchema = z
  .string()
  .meta({
    description: ' Default region to use for AWS resource creation in the AWS Mobile Hub project. ',
  })

export type ProjectRegionSchema = z.infer<typeof ProjectRegionSchema>

export const ProjectStateSchema = z
  .enum(['NORMAL', 'SYNCING', 'IMPORTING'])
  .meta({ description: ' Synchronization state for a project. ' })

export type ProjectStateSchema = z.infer<typeof ProjectStateSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type DateSchema = z.infer<typeof DateSchema>

export const ConsoleUrlSchema = z.string()

export type ConsoleUrlSchema = z.infer<typeof ConsoleUrlSchema>

export const ResourceTypeSchema = z
  .string()
  .meta({
    description:
      ' Simplified name for type of AWS resource (e.g., bucket is an Amazon S3 bucket). ',
  })

export type ResourceTypeSchema = z.infer<typeof ResourceTypeSchema>

export const ResourceNameSchema = z
  .string()
  .meta({
    description:
      ' Name of the AWS resource (e.g., for an Amazon S3 bucket this is the name of the bucket). ',
  })

export type ResourceNameSchema = z.infer<typeof ResourceNameSchema>

export const ResourceArnSchema = z
  .string()
  .meta({
    description: ' AWS resource name which uniquely identifies the resource in AWS systems. ',
  })

export type ResourceArnSchema = z.infer<typeof ResourceArnSchema>

export const FeatureSchema = z
  .string()
  .meta({
    description:
      ' Identifies which feature in AWS Mobile Hub is associated with this AWS resource. ',
  })

export type FeatureSchema = z.infer<typeof FeatureSchema>

export const AttributeValueSchema = z
  .string()
  .meta({ description: ' Value part of key-value attribute pairs. ' })

export type AttributeValueSchema = z.infer<typeof AttributeValueSchema>

export const AttributesSchema = z
  .record(z.string(), AttributeValueSchema)
  .meta({ description: ' Key-value attribute pairs. ' })

export type AttributesSchema = z.infer<typeof AttributesSchema>

export const ResourceSchema = z
  .object({
    type: ResourceTypeSchema.exactOptional(),
    name: ResourceNameSchema.exactOptional(),
    arn: ResourceArnSchema.exactOptional(),
    feature: FeatureSchema.exactOptional(),
    attributes: AttributesSchema.exactOptional(),
  })
  .meta({
    description: ' Information about an instance of an AWS resource associated with a project. ',
  })

export type ResourceSchema = z.infer<typeof ResourceSchema>

export const ResourcesSchema = z
  .array(ResourceSchema)
  .meta({ description: ' List of AWS resources associated with a project. ' })

export type ResourcesSchema = z.infer<typeof ResourcesSchema>

export const ProjectDetailsSchema = z
  .object({
    name: ProjectNameSchema.exactOptional(),
    projectId: ProjectIdSchema.exactOptional(),
    region: ProjectRegionSchema.exactOptional(),
    state: ProjectStateSchema.exactOptional(),
    createdDate: z
      .intersection(DateSchema, z.any().meta({ description: ' Date the project was created. ' }))
      .exactOptional(),
    lastUpdatedDate: z
      .intersection(
        DateSchema,
        z.any().meta({ description: ' Date of the last modification of the project. ' }),
      )
      .exactOptional(),
    consoleUrl: z
      .intersection(
        ConsoleUrlSchema,
        z
          .any()
          .meta({ description: ' Website URL for this project in the AWS Mobile Hub console. ' }),
      )
      .exactOptional(),
    resources: ResourcesSchema.exactOptional(),
  })
  .meta({ description: ' Detailed information about an AWS Mobile Hub project. ' })

export type ProjectDetailsSchema = z.infer<typeof ProjectDetailsSchema>

export const CreateProjectResultSchema = z
  .object({
    details: z
      .intersection(
        ProjectDetailsSchema,
        z
          .any()
          .meta({
            description: ' Detailed information about the created AWS Mobile Hub project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Result structure used in response to a request to create a project. ' })

export type CreateProjectResultSchema = z.infer<typeof CreateProjectResultSchema>

export const ErrorMessageSchema = z.string().meta({ description: ' The Exception Error Message. ' })

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const InternalFailureExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      ' The service has encountered an unexpected error condition which prevents it from servicing the request. ',
  })

export type InternalFailureExceptionSchema = z.infer<typeof InternalFailureExceptionSchema>

export const ServiceUnavailableExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      ' The service is temporarily unavailable. The request should be retried after some time delay. ',
  })

export type ServiceUnavailableExceptionSchema = z.infer<typeof ServiceUnavailableExceptionSchema>

export const UnauthorizedExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: ' Credentials of the caller are insufficient to authorize the request. ' })

export type UnauthorizedExceptionSchema = z.infer<typeof UnauthorizedExceptionSchema>

export const TooManyRequestsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      ' Too many requests have been received for this AWS account in too short a time. The request should be retried after some time delay. ',
  })

export type TooManyRequestsExceptionSchema = z.infer<typeof TooManyRequestsExceptionSchema>

export const BadRequestExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      ' The request cannot be processed because some parameter is not valid or the project state prevents the operation from being performed. ',
  })

export type BadRequestExceptionSchema = z.infer<typeof BadRequestExceptionSchema>

export const NotFoundExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: ' No entity can be found with the specified identifier. ' })

export type NotFoundExceptionSchema = z.infer<typeof NotFoundExceptionSchema>

export const LimitExceededExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      ' There are too many AWS Mobile Hub projects in the account or the account has exceeded the maximum number of resources in some AWS service. You should create another sub-account using AWS Organizations or remove some resources and retry your request. ',
  })

export type LimitExceededExceptionSchema = z.infer<typeof LimitExceededExceptionSchema>

export const DeleteProjectResultSchema = z
  .object({
    deletedResources: z
      .intersection(
        ResourcesSchema,
        z.any().meta({ description: ' Resources which were deleted. ' }),
      )
      .exactOptional(),
    orphanedResources: z
      .intersection(
        ResourcesSchema,
        z
          .any()
          .meta({
            description:
              ' Resources which were not deleted, due to a risk of losing potentially important data or files. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Result structure used in response to request to delete a project. ' })

export type DeleteProjectResultSchema = z.infer<typeof DeleteProjectResultSchema>

export const BundleIdSchema = z.string().meta({ description: ' Unique bundle identifier. ' })

export type BundleIdSchema = z.infer<typeof BundleIdSchema>

export const BundleTitleSchema = z.string().meta({ description: ' Title of the download bundle. ' })

export type BundleTitleSchema = z.infer<typeof BundleTitleSchema>

export const BundleVersionSchema = z
  .string()
  .meta({ description: ' Version of the download bundle. ' })

export type BundleVersionSchema = z.infer<typeof BundleVersionSchema>

export const BundleDescriptionSchema = z
  .string()
  .meta({ description: ' Description of the download bundle. ' })

export type BundleDescriptionSchema = z.infer<typeof BundleDescriptionSchema>

export const IconUrlSchema = z.string().meta({ description: ' Icon for the download bundle. ' })

export type IconUrlSchema = z.infer<typeof IconUrlSchema>

export const PlatformSchema = z
  .enum(['OSX', 'WINDOWS', 'LINUX', 'OBJC', 'SWIFT', 'ANDROID', 'JAVASCRIPT'])
  .meta({ description: ' Developer desktop or target mobile app or website platform. ' })

export type PlatformSchema = z.infer<typeof PlatformSchema>

export const PlatformsSchema = z
  .array(PlatformSchema)
  .meta({ description: ' Developer desktop or mobile app or website platforms. ' })

export type PlatformsSchema = z.infer<typeof PlatformsSchema>

export const BundleDetailsSchema = z
  .object({
    bundleId: BundleIdSchema.exactOptional(),
    title: BundleTitleSchema.exactOptional(),
    version: BundleVersionSchema.exactOptional(),
    description: BundleDescriptionSchema.exactOptional(),
    iconUrl: IconUrlSchema.exactOptional(),
    availablePlatforms: PlatformsSchema.exactOptional(),
  })
  .meta({ description: ' The details of the bundle. ' })

export type BundleDetailsSchema = z.infer<typeof BundleDetailsSchema>

export const DescribeBundleResultSchema = z
  .object({
    details: z
      .intersection(
        BundleDetailsSchema,
        z.any().meta({ description: ' The details of the bundle. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Result structure contains the details of the bundle. ' })

export type DescribeBundleResultSchema = z.infer<typeof DescribeBundleResultSchema>

export const DescribeProjectResultSchema = z
  .object({ details: ProjectDetailsSchema.exactOptional() })
  .meta({ description: ' Result structure used for requests of project details. ' })

export type DescribeProjectResultSchema = z.infer<typeof DescribeProjectResultSchema>

export const DownloadUrlSchema = z.string().meta({ description: ' The download Url. ' })

export type DownloadUrlSchema = z.infer<typeof DownloadUrlSchema>

export const ExportBundleResultSchema = z
  .object({
    downloadUrl: z
      .intersection(
        DownloadUrlSchema,
        z
          .any()
          .meta({
            description:
              ' URL which contains the custom-generated SDK and tool packages used to integrate the client mobile app or web app with the AWS resources created by the AWS Mobile Hub project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      ' Result structure which contains link to download custom-generated SDK and tool packages used to integrate mobile web or app clients with backed AWS resources. ',
  })

export type ExportBundleResultSchema = z.infer<typeof ExportBundleResultSchema>

export const ShareUrlSchema = z
  .string()
  .meta({
    description:
      ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
  })

export type ShareUrlSchema = z.infer<typeof ShareUrlSchema>

export const SnapshotIdSchema = z
  .string()
  .meta({
    description:
      ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
  })

export type SnapshotIdSchema = z.infer<typeof SnapshotIdSchema>

export const ExportProjectResultSchema = z
  .object({
    downloadUrl: z
      .intersection(
        DownloadUrlSchema,
        z
          .any()
          .meta({
            description:
              ' URL which can be used to download the exported project configuation file(s). ',
          }),
      )
      .exactOptional(),
    shareUrl: z
      .intersection(
        ShareUrlSchema,
        z
          .any()
          .meta({
            description:
              ' URL which can be shared to allow other AWS users to create their own project in AWS Mobile Hub with the same configuration as the specified project. This URL pertains to a snapshot in time of the project configuration that is created when this API is called. If you want to share additional changes to your project configuration, then you will need to create and share a new snapshot by calling this method again. ',
          }),
      )
      .exactOptional(),
    snapshotId: z
      .intersection(
        SnapshotIdSchema,
        z
          .any()
          .meta({
            description:
              ' Unique identifier for the exported snapshot of the project configuration. This snapshot identifier is included in the share URL. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Result structure used for requests to export project configuration details. ',
  })

export type ExportProjectResultSchema = z.infer<typeof ExportProjectResultSchema>

export const BundleListSchema = z
  .array(BundleDetailsSchema)
  .meta({ description: ' A list of bundles. ' })

export type BundleListSchema = z.infer<typeof BundleListSchema>

export const NextTokenSchema = z
  .string()
  .meta({
    description:
      ' Pagination token. Set to null to start listing records from start. If non-null pagination token is returned in a result, then pass its value in here in another request to list more entries. ',
  })

export type NextTokenSchema = z.infer<typeof NextTokenSchema>

export const ListBundlesResultSchema = z
  .object({
    bundleList: z
      .intersection(BundleListSchema, z.any().meta({ description: ' A list of bundles. ' }))
      .exactOptional(),
    nextToken: z
      .intersection(
        NextTokenSchema,
        z
          .any()
          .meta({
            description:
              ' Pagination token. If non-null pagination token is returned in a result, then pass its value in another request to fetch more entries. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: ' Result structure contains a list of all available bundles with details. ',
  })

export type ListBundlesResultSchema = z.infer<typeof ListBundlesResultSchema>

export const ProjectSummarySchema = z
  .object({
    name: z
      .intersection(ProjectNameSchema, z.any().meta({ description: ' Name of the project. ' }))
      .exactOptional(),
    projectId: z
      .intersection(ProjectIdSchema, z.any().meta({ description: ' Unique project identifier. ' }))
      .exactOptional(),
  })
  .meta({ description: ' Summary information about an AWS Mobile Hub project. ' })

export type ProjectSummarySchema = z.infer<typeof ProjectSummarySchema>

export const ProjectSummariesSchema = z
  .array(ProjectSummarySchema)
  .meta({ description: ' List of projects. ' })

export type ProjectSummariesSchema = z.infer<typeof ProjectSummariesSchema>

export const ListProjectsResultSchema = z
  .object({
    projects: ProjectSummariesSchema.exactOptional(),
    nextToken: NextTokenSchema.exactOptional(),
  })
  .meta({ description: ' Result structure used for requests to list projects in AWS Mobile Hub. ' })

export type ListProjectsResultSchema = z.infer<typeof ListProjectsResultSchema>

export const UpdateProjectResultSchema = z
  .object({
    details: z
      .intersection(
        ProjectDetailsSchema,
        z
          .any()
          .meta({
            description: ' Detailed information about the updated AWS Mobile Hub project. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Result structure used for requests to updated project configuration. ' })

export type UpdateProjectResultSchema = z.infer<typeof UpdateProjectResultSchema>

export const AccountActionRequiredExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: ' Account Action is required in order to continue the request. ' })

export type AccountActionRequiredExceptionSchema = z.infer<
  typeof AccountActionRequiredExceptionSchema
>

export const AttributeKeySchema = z
  .string()
  .meta({ description: ' Key part of key-value attribute pairs. ' })

export type AttributeKeySchema = z.infer<typeof AttributeKeySchema>

export const BooleanSchema = z.boolean()

export type BooleanSchema = z.infer<typeof BooleanSchema>

export const ContentsSchema = z.string().meta({ description: ' Binary file data. ' })

export type ContentsSchema = z.infer<typeof ContentsSchema>

export const CreateProjectRequestSchema = z
  .object({
    contents: z
      .intersection(
        ContentsSchema,
        z
          .any()
          .meta({
            description:
              ' ZIP or YAML file which contains configuration settings to be used when creating the project. This may be the contents of the file downloaded from the URL provided in an export project operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request structure used to request a project be created. ' })

export type CreateProjectRequestSchema = z.infer<typeof CreateProjectRequestSchema>

export const DeleteProjectRequestSchema = z
  .object({})
  .meta({ description: ' Request structure used to request a project be deleted. ' })

export type DeleteProjectRequestSchema = z.infer<typeof DeleteProjectRequestSchema>

export const DescribeBundleRequestSchema = z
  .object({})
  .meta({ description: ' Request structure to request the details of a specific bundle. ' })

export type DescribeBundleRequestSchema = z.infer<typeof DescribeBundleRequestSchema>

export const DescribeProjectRequestSchema = z
  .object({})
  .meta({ description: ' Request structure used to request details about a project. ' })

export type DescribeProjectRequestSchema = z.infer<typeof DescribeProjectRequestSchema>

export const ExportBundleRequestSchema = z
  .object({})
  .meta({
    description:
      ' Request structure used to request generation of custom SDK and tool packages required to integrate mobile web or app clients with backed AWS resources. ',
  })

export type ExportBundleRequestSchema = z.infer<typeof ExportBundleRequestSchema>

export const ExportProjectRequestSchema = z
  .object({})
  .meta({
    description: ' Request structure used in requests to export project configuration details. ',
  })

export type ExportProjectRequestSchema = z.infer<typeof ExportProjectRequestSchema>

export const MaxResultsSchema = z
  .int()
  .meta({ description: ' Maximum number of records to list in a single response. ' })

export type MaxResultsSchema = z.infer<typeof MaxResultsSchema>

export const ListBundlesRequestSchema = z
  .object({})
  .meta({ description: ' Request structure to request all available bundles. ' })

export type ListBundlesRequestSchema = z.infer<typeof ListBundlesRequestSchema>

export const ListProjectsRequestSchema = z
  .object({})
  .meta({ description: ' Request structure used to request projects list in AWS Mobile Hub. ' })

export type ListProjectsRequestSchema = z.infer<typeof ListProjectsRequestSchema>

export const UpdateProjectRequestSchema = z
  .object({
    contents: z
      .intersection(
        ContentsSchema,
        z
          .any()
          .meta({
            description:
              ' ZIP or YAML file which contains project configuration to be updated. This should be the contents of the file downloaded from the URL provided in an export project operation. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: ' Request structure used for requests to update project configuration. ' })

export type UpdateProjectRequestSchema = z.infer<typeof UpdateProjectRequestSchema>
