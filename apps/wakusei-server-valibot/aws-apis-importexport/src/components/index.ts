import * as v from 'valibot'

export const SuccessSchema = v.pipe(
  v.boolean(),
  v.description('Specifies whether (true) or not (false) AWS Import/Export updated your job.'),
)

export type SuccessSchema = v.InferOutput<typeof SuccessSchema>

export const CancelJobOutputSchema = v.pipe(
  v.partial(v.object({ Success: SuccessSchema })),
  v.description('Output structure for the CancelJob operation.'),
)

export type CancelJobOutputSchema = v.InferOutput<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = v.pipe(
  v.string(),
  v.description('The human-readable description of a particular error.'),
)

export type ErrorMessageSchema = v.InferOutput<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The JOBID was missing, not found, or not associated with the AWS account.'),
)

export type InvalidJobIdExceptionSchema = v.InferOutput<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('Indicates that the specified job has expired out of the system.'),
)

export type ExpiredJobIdExceptionSchema = v.InferOutput<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The specified job ID has been canceled and is no longer valid.'),
)

export type CanceledJobIdExceptionSchema = v.InferOutput<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('AWS Import/Export cannot cancel the job'),
)

export type UnableToCancelJobIdExceptionSchema = v.InferOutput<
  typeof UnableToCancelJobIdExceptionSchema
>

export const InvalidAccessKeyIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  ),
)

export type InvalidAccessKeyIdExceptionSchema = v.InferOutput<
  typeof InvalidAccessKeyIdExceptionSchema
>

export const InvalidVersionExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The client tool version is invalid.'),
)

export type InvalidVersionExceptionSchema = v.InferOutput<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = v.pipe(
  v.string(),
  v.description('A unique identifier which refers to a particular job.'),
)

export type JobIdSchema = v.InferOutput<typeof JobIdSchema>

export const JobTypeSchema = v.pipe(
  v.picklist(['Import', 'Export']),
  v.description('Specifies whether the job to initiate is an import or export job.'),
)

export type JobTypeSchema = v.InferOutput<typeof JobTypeSchema>

export const SignatureSchema = v.pipe(
  v.string(),
  v.description(
    'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
  ),
)

export type SignatureSchema = v.InferOutput<typeof SignatureSchema>

export const SignatureFileContentsSchema = v.pipe(
  v.string(),
  v.description('The actual text of the SIGNATURE file to be written to disk.'),
)

export type SignatureFileContentsSchema = v.InferOutput<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = v.pipe(
  v.string(),
  v.description(
    'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
  ),
)

export type WarningMessageSchema = v.InferOutput<typeof WarningMessageSchema>

export const DescriptionSchema = v.pipe(
  v.string(),
  v.description('The associated description for this object.'),
)

export type DescriptionSchema = v.InferOutput<typeof DescriptionSchema>

export const URLSchema = v.pipe(v.string(), v.description('The URL for a given Artifact.'))

export type URLSchema = v.InferOutput<typeof URLSchema>

export const ArtifactSchema = v.pipe(
  v.partial(v.object({ Description: DescriptionSchema, URL: URLSchema })),
  v.description(
    'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  ),
)

export type ArtifactSchema = v.InferOutput<typeof ArtifactSchema>

export const ArtifactListSchema = v.pipe(
  v.array(ArtifactSchema),
  v.description('A collection of artifacts.'),
)

export type ArtifactListSchema = v.InferOutput<typeof ArtifactListSchema>

export const CreateJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobId: JobIdSchema,
      JobType: JobTypeSchema,
      Signature: SignatureSchema,
      SignatureFileContents: SignatureFileContentsSchema,
      WarningMessage: WarningMessageSchema,
      ArtifactList: ArtifactListSchema,
    }),
  ),
  v.description('Output structure for the CreateJob operation.'),
)

export type CreateJobOutputSchema = v.InferOutput<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more required parameters was missing from the request.'),
)

export type MissingParameterExceptionSchema = v.InferOutput<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more parameters had an invalid value.'),
)

export type InvalidParameterExceptionSchema = v.InferOutput<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The address specified in the manifest is invalid.'),
)

export type InvalidAddressExceptionSchema = v.InferOutput<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more manifest fields was invalid. Please correct and resubmit.'),
)

export type InvalidManifestFieldExceptionSchema = v.InferOutput<
  typeof InvalidManifestFieldExceptionSchema
>

export const MissingManifestFieldExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  ),
)

export type MissingManifestFieldExceptionSchema = v.InferOutput<
  typeof MissingManifestFieldExceptionSchema
>

export const NoSuchBucketExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  ),
)

export type NoSuchBucketExceptionSchema = v.InferOutput<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more required customs parameters was missing from the manifest.'),
)

export type MissingCustomsExceptionSchema = v.InferOutput<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('One or more customs parameters was invalid. Please correct and resubmit.'),
)

export type InvalidCustomsExceptionSchema = v.InferOutput<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('File system specified in export manifest is invalid.'),
)

export type InvalidFileSystemExceptionSchema = v.InferOutput<
  typeof InvalidFileSystemExceptionSchema
>

export const MultipleRegionsExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  ),
)

export type MultipleRegionsExceptionSchema = v.InferOutput<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('The account specified does not have the appropriate bucket permissions.'),
)

export type BucketPermissionExceptionSchema = v.InferOutput<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('Your manifest is not well-formed.'),
)

export type MalformedManifestExceptionSchema = v.InferOutput<
  typeof MalformedManifestExceptionSchema
>

export const CreateJobQuotaExceededExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description(
    'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  ),
)

export type CreateJobQuotaExceededExceptionSchema = v.InferOutput<
  typeof CreateJobQuotaExceededExceptionSchema
>

export const GenericStringSchema = v.string()

export type GenericStringSchema = v.InferOutput<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = v.partial(
  v.object({ ShippingLabelURL: GenericStringSchema, Warning: GenericStringSchema }),
)

export type GetShippingLabelOutputSchema = v.InferOutput<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = v.pipe(
  v.string(),
  v.description('A token representing the location of the storage device, such as "AtAWS".'),
)

export type LocationCodeSchema = v.InferOutput<typeof LocationCodeSchema>

export const LocationMessageSchema = v.pipe(
  v.string(),
  v.description('A more human readable form of the physical location of the storage device.'),
)

export type LocationMessageSchema = v.InferOutput<typeof LocationMessageSchema>

export const ProgressCodeSchema = v.pipe(
  v.string(),
  v.description('A token representing the state of the job, such as "Started".'),
)

export type ProgressCodeSchema = v.InferOutput<typeof ProgressCodeSchema>

export const ProgressMessageSchema = v.pipe(
  v.string(),
  v.description('A more human readable form of the job status.'),
)

export type ProgressMessageSchema = v.InferOutput<typeof ProgressMessageSchema>

export const CarrierSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the shipping company. This value is included when the LocationCode is "Returned".',
  ),
)

export type CarrierSchema = v.InferOutput<typeof CarrierSchema>

export const TrackingNumberSchema = v.pipe(
  v.string(),
  v.description(
    'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
  ),
)

export type TrackingNumberSchema = v.InferOutput<typeof TrackingNumberSchema>

export const LogBucketSchema = v.pipe(v.string(), v.description('Amazon S3 bucket for user logs.'))

export type LogBucketSchema = v.InferOutput<typeof LogBucketSchema>

export const LogKeySchema = v.pipe(
  v.string(),
  v.description('The key where the user logs were stored.'),
)

export type LogKeySchema = v.InferOutput<typeof LogKeySchema>

export const ErrorCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
  ),
)

export type ErrorCountSchema = v.InferOutput<typeof ErrorCountSchema>

export const CurrentManifestSchema = v.pipe(
  v.string(),
  v.description('The last manifest submitted, which will be used to process the job.'),
)

export type CurrentManifestSchema = v.InferOutput<typeof CurrentManifestSchema>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
  ),
)

export type CreationDateSchema = v.InferOutput<typeof CreationDateSchema>

export const GetStatusOutputSchema = v.pipe(
  v.partial(
    v.object({
      JobId: JobIdSchema,
      JobType: JobTypeSchema,
      LocationCode: LocationCodeSchema,
      LocationMessage: LocationMessageSchema,
      ProgressCode: ProgressCodeSchema,
      ProgressMessage: ProgressMessageSchema,
      Carrier: CarrierSchema,
      TrackingNumber: TrackingNumberSchema,
      LogBucket: LogBucketSchema,
      LogKey: LogKeySchema,
      ErrorCount: ErrorCountSchema,
      Signature: SignatureSchema,
      SignatureFileContents: SignatureSchema,
      CurrentManifest: CurrentManifestSchema,
      CreationDate: CreationDateSchema,
      ArtifactList: ArtifactListSchema,
    }),
  ),
  v.description('Output structure for the GetStatus operation.'),
)

export type GetStatusOutputSchema = v.InferOutput<typeof GetStatusOutputSchema>

export const IsCanceledSchema = v.pipe(
  v.boolean(),
  v.description('Indicates whether the job was canceled.'),
)

export type IsCanceledSchema = v.InferOutput<typeof IsCanceledSchema>

export const JobSchema = v.pipe(
  v.partial(
    v.object({
      JobId: JobIdSchema,
      CreationDate: CreationDateSchema,
      IsCanceled: IsCanceledSchema,
      JobType: JobTypeSchema,
    }),
  ),
  v.description('Representation of a job returned by the ListJobs operation.'),
)

export type JobSchema = v.InferOutput<typeof JobSchema>

export const JobsListSchema = v.pipe(
  v.array(JobSchema),
  v.description('A list container for Jobs returned by the ListJobs operation.'),
)

export type JobsListSchema = v.InferOutput<typeof JobsListSchema>

export const IsTruncatedSchema = v.pipe(
  v.boolean(),
  v.description(
    'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
  ),
)

export type IsTruncatedSchema = v.InferOutput<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = v.pipe(
  v.partial(v.object({ Jobs: JobsListSchema, IsTruncated: IsTruncatedSchema })),
  v.description('Output structure for the ListJobs operation.'),
)

export type ListJobsOutputSchema = v.InferOutput<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = v.pipe(
  v.partial(
    v.object({
      Success: SuccessSchema,
      WarningMessage: WarningMessageSchema,
      ArtifactList: ArtifactListSchema,
    }),
  ),
  v.description('Output structure for the UpateJob operation.'),
)

export type UpdateJobOutputSchema = v.InferOutput<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = v.pipe(
  v.partial(v.object({ message: ErrorMessageSchema })),
  v.description('AWS Import/Export cannot update the job'),
)

export type UnableToUpdateJobIdExceptionSchema = v.InferOutput<
  typeof UnableToUpdateJobIdExceptionSchema
>

export const APIVersionSchema = v.pipe(
  v.string(),
  v.description('Specifies the version of the client tool.'),
)

export type APIVersionSchema = v.InferOutput<typeof APIVersionSchema>

export const CancelJobInputSchema = v.pipe(
  v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
  v.description('Input structure for the CancelJob operation.'),
)

export type CancelJobInputSchema = v.InferOutput<typeof CancelJobInputSchema>

export const ManifestSchema = v.pipe(
  v.string(),
  v.description('The UTF-8 encoded text of the manifest file.'),
)

export type ManifestSchema = v.InferOutput<typeof ManifestSchema>

export const ManifestAddendumSchema = v.pipe(v.string(), v.description('For internal use only.'))

export type ManifestAddendumSchema = v.InferOutput<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = v.pipe(
  v.boolean(),
  v.description(
    'Validate the manifest and parameter values in the request but do not actually create a job.',
  ),
)

export type ValidateOnlySchema = v.InferOutput<typeof ValidateOnlySchema>

export const CreateJobInputSchema = v.pipe(
  v.object({
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: v.optional(ManifestAddendumSchema),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: v.optional(APIVersionSchema),
  }),
  v.description('Input structure for the CreateJob operation.'),
)

export type CreateJobInputSchema = v.InferOutput<typeof CreateJobInputSchema>

export const JobIdListSchema = v.array(GenericStringSchema)

export type JobIdListSchema = v.InferOutput<typeof JobIdListSchema>

export const NameSchema = v.pipe(
  v.string(),
  v.description('Specifies the name of the person responsible for shipping this package.'),
)

export type NameSchema = v.InferOutput<typeof NameSchema>

export const CompanySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of the company that will ship this package.'),
)

export type CompanySchema = v.InferOutput<typeof CompanySchema>

export const PhoneNumberSchema = v.pipe(
  v.string(),
  v.description('Specifies the phone number of the person responsible for shipping this package.'),
)

export type PhoneNumberSchema = v.InferOutput<typeof PhoneNumberSchema>

export const CountrySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your country for the return address.'),
)

export type CountrySchema = v.InferOutput<typeof CountrySchema>

export const StateOrProvinceSchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your state or your province for the return address.'),
)

export type StateOrProvinceSchema = v.InferOutput<typeof StateOrProvinceSchema>

export const CitySchema = v.pipe(
  v.string(),
  v.description('Specifies the name of your city for the return address.'),
)

export type CitySchema = v.InferOutput<typeof CitySchema>

export const PostalCodeSchema = v.pipe(
  v.string(),
  v.description('Specifies the postal code for the return address.'),
)

export type PostalCodeSchema = v.InferOutput<typeof PostalCodeSchema>

export const Street1Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
  ),
)

export type Street1Schema = v.InferOutput<typeof Street1Schema>

export const Street2Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the optional second part of the street address for the return address, for example Suite 100.',
  ),
)

export type Street2Schema = v.InferOutput<typeof Street2Schema>

export const Street3Schema = v.pipe(
  v.string(),
  v.description(
    'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
  ),
)

export type Street3Schema = v.InferOutput<typeof Street3Schema>

export const GetShippingLabelInputSchema = v.object({
  jobIds: JobIdListSchema,
  name: v.optional(NameSchema),
  company: v.optional(CompanySchema),
  phoneNumber: v.optional(PhoneNumberSchema),
  country: v.optional(CountrySchema),
  stateOrProvince: v.optional(StateOrProvinceSchema),
  city: v.optional(CitySchema),
  postalCode: v.optional(PostalCodeSchema),
  street1: v.optional(Street1Schema),
  street2: v.optional(Street2Schema),
  street3: v.optional(Street3Schema),
  APIVersion: v.optional(APIVersionSchema),
})

export type GetShippingLabelInputSchema = v.InferOutput<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = v.pipe(
  v.object({ JobId: JobIdSchema, APIVersion: v.optional(APIVersionSchema) }),
  v.description('Input structure for the GetStatus operation.'),
)

export type GetStatusInputSchema = v.InferOutput<typeof GetStatusInputSchema>

export const MaxJobsSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description(
    'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
  ),
)

export type MaxJobsSchema = v.InferOutput<typeof MaxJobsSchema>

export const MarkerSchema = v.pipe(
  v.string(),
  v.description(
    'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
  ),
)

export type MarkerSchema = v.InferOutput<typeof MarkerSchema>

export const ListJobsInputSchema = v.pipe(
  v.partial(
    v.object({ MaxJobs: MaxJobsSchema, Marker: MarkerSchema, APIVersion: APIVersionSchema }),
  ),
  v.description('Input structure for the ListJobs operation.'),
)

export type ListJobsInputSchema = v.InferOutput<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = v.pipe(
  v.object({
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: v.optional(APIVersionSchema),
  }),
  v.description('Input structure for the UpateJob operation.'),
)

export type UpdateJobInputSchema = v.InferOutput<typeof UpdateJobInputSchema>
