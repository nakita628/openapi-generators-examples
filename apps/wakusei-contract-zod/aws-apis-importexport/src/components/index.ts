import * as z from 'zod'

export const SuccessSchema = z
  .boolean()
  .meta({
    description: 'Specifies whether (true) or not (false) AWS Import/Export updated your job.',
  })

export type SuccessSchema = z.infer<typeof SuccessSchema>

export const CancelJobOutputSchema = z
  .object({ Success: SuccessSchema.exactOptional() })
  .meta({ description: 'Output structure for the CancelJob operation.' })

export type CancelJobOutputSchema = z.infer<typeof CancelJobOutputSchema>

export const ErrorMessageSchema = z
  .string()
  .meta({ description: 'The human-readable description of a particular error.' })

export type ErrorMessageSchema = z.infer<typeof ErrorMessageSchema>

export const InvalidJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description: 'The JOBID was missing, not found, or not associated with the AWS account.',
  })

export type InvalidJobIdExceptionSchema = z.infer<typeof InvalidJobIdExceptionSchema>

export const ExpiredJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'Indicates that the specified job has expired out of the system.' })

export type ExpiredJobIdExceptionSchema = z.infer<typeof ExpiredJobIdExceptionSchema>

export const CanceledJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The specified job ID has been canceled and is no longer valid.' })

export type CanceledJobIdExceptionSchema = z.infer<typeof CanceledJobIdExceptionSchema>

export const UnableToCancelJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'AWS Import/Export cannot cancel the job' })

export type UnableToCancelJobIdExceptionSchema = z.infer<typeof UnableToCancelJobIdExceptionSchema>

export const InvalidAccessKeyIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      "The AWS Access Key ID specified in the request did not match the manifest's accessKeyId value. The manifest and the request authentication must use the same AWS Access Key ID.",
  })

export type InvalidAccessKeyIdExceptionSchema = z.infer<typeof InvalidAccessKeyIdExceptionSchema>

export const InvalidVersionExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The client tool version is invalid.' })

export type InvalidVersionExceptionSchema = z.infer<typeof InvalidVersionExceptionSchema>

export const JobIdSchema = z
  .string()
  .meta({ description: 'A unique identifier which refers to a particular job.' })

export type JobIdSchema = z.infer<typeof JobIdSchema>

export const JobTypeSchema = z
  .enum(['Import', 'Export'])
  .meta({ description: 'Specifies whether the job to initiate is an import or export job.' })

export type JobTypeSchema = z.infer<typeof JobTypeSchema>

export const SignatureSchema = z
  .string()
  .meta({
    description:
      'An encrypted code used to authenticate the request and response, for example, "DV+TpDfx1/TdSE9ktyK9k/bDTVI=". Only use this value is you want to create the signature file yourself. Generally you should use the SignatureFileContents value.',
  })

export type SignatureSchema = z.infer<typeof SignatureSchema>

export const SignatureFileContentsSchema = z
  .string()
  .meta({ description: 'The actual text of the SIGNATURE file to be written to disk.' })

export type SignatureFileContentsSchema = z.infer<typeof SignatureFileContentsSchema>

export const WarningMessageSchema = z
  .string()
  .meta({
    description:
      'An optional message notifying you of non-fatal issues with the job, such as use of an incompatible Amazon S3 bucket name.',
  })

export type WarningMessageSchema = z.infer<typeof WarningMessageSchema>

export const DescriptionSchema = z
  .string()
  .meta({ description: 'The associated description for this object.' })

export type DescriptionSchema = z.infer<typeof DescriptionSchema>

export const URLSchema = z.string().meta({ description: 'The URL for a given Artifact.' })

export type URLSchema = z.infer<typeof URLSchema>

export const ArtifactSchema = z
  .object({ Description: DescriptionSchema.exactOptional(), URL: URLSchema.exactOptional() })
  .meta({
    description:
      'A discrete item that contains the description and URL of an artifact (such as a PDF).',
  })

export type ArtifactSchema = z.infer<typeof ArtifactSchema>

export const ArtifactListSchema = z
  .array(ArtifactSchema)
  .meta({ description: 'A collection of artifacts.' })

export type ArtifactListSchema = z.infer<typeof ArtifactListSchema>

export const CreateJobOutputSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
    Signature: SignatureSchema.exactOptional(),
    SignatureFileContents: SignatureFileContentsSchema.exactOptional(),
    WarningMessage: WarningMessageSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the CreateJob operation.' })

export type CreateJobOutputSchema = z.infer<typeof CreateJobOutputSchema>

export const MissingParameterExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more required parameters was missing from the request.' })

export type MissingParameterExceptionSchema = z.infer<typeof MissingParameterExceptionSchema>

export const InvalidParameterExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more parameters had an invalid value.' })

export type InvalidParameterExceptionSchema = z.infer<typeof InvalidParameterExceptionSchema>

export const InvalidAddressExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The address specified in the manifest is invalid.' })

export type InvalidAddressExceptionSchema = z.infer<typeof InvalidAddressExceptionSchema>

export const InvalidManifestFieldExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more manifest fields was invalid. Please correct and resubmit.' })

export type InvalidManifestFieldExceptionSchema = z.infer<
  typeof InvalidManifestFieldExceptionSchema
>

export const MissingManifestFieldExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'One or more required fields were missing from the manifest file. Please correct and resubmit.',
  })

export type MissingManifestFieldExceptionSchema = z.infer<
  typeof MissingManifestFieldExceptionSchema
>

export const NoSuchBucketExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      "The specified bucket does not exist. Create the specified bucket or change the manifest's bucket, exportBucket, or logBucket field to a bucket that the account, as specified by the manifest's Access Key ID, has write permissions to.",
  })

export type NoSuchBucketExceptionSchema = z.infer<typeof NoSuchBucketExceptionSchema>

export const MissingCustomsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more required customs parameters was missing from the manifest.' })

export type MissingCustomsExceptionSchema = z.infer<typeof MissingCustomsExceptionSchema>

export const InvalidCustomsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'One or more customs parameters was invalid. Please correct and resubmit.' })

export type InvalidCustomsExceptionSchema = z.infer<typeof InvalidCustomsExceptionSchema>

export const InvalidFileSystemExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'File system specified in export manifest is invalid.' })

export type InvalidFileSystemExceptionSchema = z.infer<typeof InvalidFileSystemExceptionSchema>

export const MultipleRegionsExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Your manifest file contained buckets from multiple regions. A job is restricted to buckets from one region. Please correct and resubmit.',
  })

export type MultipleRegionsExceptionSchema = z.infer<typeof MultipleRegionsExceptionSchema>

export const BucketPermissionExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'The account specified does not have the appropriate bucket permissions.' })

export type BucketPermissionExceptionSchema = z.infer<typeof BucketPermissionExceptionSchema>

export const MalformedManifestExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'Your manifest is not well-formed.' })

export type MalformedManifestExceptionSchema = z.infer<typeof MalformedManifestExceptionSchema>

export const CreateJobQuotaExceededExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({
    description:
      'Each account can create only a certain number of jobs per day. If you need to create more than this, please contact awsimportexport@amazon.com to explain your particular use case.',
  })

export type CreateJobQuotaExceededExceptionSchema = z.infer<
  typeof CreateJobQuotaExceededExceptionSchema
>

export const GenericStringSchema = z.string()

export type GenericStringSchema = z.infer<typeof GenericStringSchema>

export const GetShippingLabelOutputSchema = z.object({
  ShippingLabelURL: GenericStringSchema.exactOptional(),
  Warning: GenericStringSchema.exactOptional(),
})

export type GetShippingLabelOutputSchema = z.infer<typeof GetShippingLabelOutputSchema>

export const LocationCodeSchema = z
  .string()
  .meta({
    description: 'A token representing the location of the storage device, such as "AtAWS".',
  })

export type LocationCodeSchema = z.infer<typeof LocationCodeSchema>

export const LocationMessageSchema = z
  .string()
  .meta({
    description: 'A more human readable form of the physical location of the storage device.',
  })

export type LocationMessageSchema = z.infer<typeof LocationMessageSchema>

export const ProgressCodeSchema = z
  .string()
  .meta({ description: 'A token representing the state of the job, such as "Started".' })

export type ProgressCodeSchema = z.infer<typeof ProgressCodeSchema>

export const ProgressMessageSchema = z
  .string()
  .meta({ description: 'A more human readable form of the job status.' })

export type ProgressMessageSchema = z.infer<typeof ProgressMessageSchema>

export const CarrierSchema = z
  .string()
  .meta({
    description:
      'Name of the shipping company. This value is included when the LocationCode is "Returned".',
  })

export type CarrierSchema = z.infer<typeof CarrierSchema>

export const TrackingNumberSchema = z
  .string()
  .meta({
    description:
      'The shipping tracking number assigned by AWS Import/Export to the storage device when it\'s returned to you. We return this value when the LocationCode is "Returned".',
  })

export type TrackingNumberSchema = z.infer<typeof TrackingNumberSchema>

export const LogBucketSchema = z.string().meta({ description: 'Amazon S3 bucket for user logs.' })

export type LogBucketSchema = z.infer<typeof LogBucketSchema>

export const LogKeySchema = z
  .string()
  .meta({ description: 'The key where the user logs were stored.' })

export type LogKeySchema = z.infer<typeof LogKeySchema>

export const ErrorCountSchema = z
  .int()
  .meta({
    description:
      'Number of errors. We return this value when the ProgressCode is Success or SuccessWithErrors.',
  })

export type ErrorCountSchema = z.infer<typeof ErrorCountSchema>

export const CurrentManifestSchema = z
  .string()
  .meta({ description: 'The last manifest submitted, which will be used to process the job.' })

export type CurrentManifestSchema = z.infer<typeof CurrentManifestSchema>

export const CreationDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Timestamp of the CreateJob request in ISO8601 date format. For example "2010-03-28T20:27:35Z".',
  })

export type CreationDateSchema = z.infer<typeof CreationDateSchema>

export const GetStatusOutputSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
    LocationCode: LocationCodeSchema.exactOptional(),
    LocationMessage: LocationMessageSchema.exactOptional(),
    ProgressCode: ProgressCodeSchema.exactOptional(),
    ProgressMessage: ProgressMessageSchema.exactOptional(),
    Carrier: CarrierSchema.exactOptional(),
    TrackingNumber: TrackingNumberSchema.exactOptional(),
    LogBucket: LogBucketSchema.exactOptional(),
    LogKey: LogKeySchema.exactOptional(),
    ErrorCount: ErrorCountSchema.exactOptional(),
    Signature: SignatureSchema.exactOptional(),
    SignatureFileContents: SignatureSchema.exactOptional(),
    CurrentManifest: CurrentManifestSchema.exactOptional(),
    CreationDate: CreationDateSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the GetStatus operation.' })

export type GetStatusOutputSchema = z.infer<typeof GetStatusOutputSchema>

export const IsCanceledSchema = z
  .boolean()
  .meta({ description: 'Indicates whether the job was canceled.' })

export type IsCanceledSchema = z.infer<typeof IsCanceledSchema>

export const JobSchema = z
  .object({
    JobId: JobIdSchema.exactOptional(),
    CreationDate: CreationDateSchema.exactOptional(),
    IsCanceled: IsCanceledSchema.exactOptional(),
    JobType: JobTypeSchema.exactOptional(),
  })
  .meta({ description: 'Representation of a job returned by the ListJobs operation.' })

export type JobSchema = z.infer<typeof JobSchema>

export const JobsListSchema = z
  .array(JobSchema)
  .meta({ description: 'A list container for Jobs returned by the ListJobs operation.' })

export type JobsListSchema = z.infer<typeof JobsListSchema>

export const IsTruncatedSchema = z
  .boolean()
  .meta({
    description:
      'Indicates whether the list of jobs was truncated. If true, then call ListJobs again using the last JobId element as the marker.',
  })

export type IsTruncatedSchema = z.infer<typeof IsTruncatedSchema>

export const ListJobsOutputSchema = z
  .object({ Jobs: JobsListSchema.exactOptional(), IsTruncated: IsTruncatedSchema.exactOptional() })
  .meta({ description: 'Output structure for the ListJobs operation.' })

export type ListJobsOutputSchema = z.infer<typeof ListJobsOutputSchema>

export const UpdateJobOutputSchema = z
  .object({
    Success: SuccessSchema.exactOptional(),
    WarningMessage: WarningMessageSchema.exactOptional(),
    ArtifactList: ArtifactListSchema.exactOptional(),
  })
  .meta({ description: 'Output structure for the UpateJob operation.' })

export type UpdateJobOutputSchema = z.infer<typeof UpdateJobOutputSchema>

export const UnableToUpdateJobIdExceptionSchema = z
  .object({ message: ErrorMessageSchema.exactOptional() })
  .meta({ description: 'AWS Import/Export cannot update the job' })

export type UnableToUpdateJobIdExceptionSchema = z.infer<typeof UnableToUpdateJobIdExceptionSchema>

export const APIVersionSchema = z
  .string()
  .meta({ description: 'Specifies the version of the client tool.' })

export type APIVersionSchema = z.infer<typeof APIVersionSchema>

export const CancelJobInputSchema = z
  .object({ JobId: JobIdSchema, APIVersion: APIVersionSchema.exactOptional() })
  .meta({ description: 'Input structure for the CancelJob operation.' })

export type CancelJobInputSchema = z.infer<typeof CancelJobInputSchema>

export const ManifestSchema = z
  .string()
  .meta({ description: 'The UTF-8 encoded text of the manifest file.' })

export type ManifestSchema = z.infer<typeof ManifestSchema>

export const ManifestAddendumSchema = z.string().meta({ description: 'For internal use only.' })

export type ManifestAddendumSchema = z.infer<typeof ManifestAddendumSchema>

export const ValidateOnlySchema = z
  .boolean()
  .meta({
    description:
      'Validate the manifest and parameter values in the request but do not actually create a job.',
  })

export type ValidateOnlySchema = z.infer<typeof ValidateOnlySchema>

export const CreateJobInputSchema = z
  .object({
    JobType: JobTypeSchema,
    Manifest: ManifestSchema,
    ManifestAddendum: ManifestAddendumSchema.exactOptional(),
    ValidateOnly: ValidateOnlySchema,
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the CreateJob operation.' })

export type CreateJobInputSchema = z.infer<typeof CreateJobInputSchema>

export const JobIdListSchema = z.array(GenericStringSchema)

export type JobIdListSchema = z.infer<typeof JobIdListSchema>

export const NameSchema = z
  .string()
  .meta({ description: 'Specifies the name of the person responsible for shipping this package.' })

export type NameSchema = z.infer<typeof NameSchema>

export const CompanySchema = z
  .string()
  .meta({ description: 'Specifies the name of the company that will ship this package.' })

export type CompanySchema = z.infer<typeof CompanySchema>

export const PhoneNumberSchema = z
  .string()
  .meta({
    description: 'Specifies the phone number of the person responsible for shipping this package.',
  })

export type PhoneNumberSchema = z.infer<typeof PhoneNumberSchema>

export const CountrySchema = z
  .string()
  .meta({ description: 'Specifies the name of your country for the return address.' })

export type CountrySchema = z.infer<typeof CountrySchema>

export const StateOrProvinceSchema = z
  .string()
  .meta({
    description: 'Specifies the name of your state or your province for the return address.',
  })

export type StateOrProvinceSchema = z.infer<typeof StateOrProvinceSchema>

export const CitySchema = z
  .string()
  .meta({ description: 'Specifies the name of your city for the return address.' })

export type CitySchema = z.infer<typeof CitySchema>

export const PostalCodeSchema = z
  .string()
  .meta({ description: 'Specifies the postal code for the return address.' })

export type PostalCodeSchema = z.infer<typeof PostalCodeSchema>

export const Street1Schema = z
  .string()
  .meta({
    description:
      'Specifies the first part of the street address for the return address, for example 1234 Main Street.',
  })

export type Street1Schema = z.infer<typeof Street1Schema>

export const Street2Schema = z
  .string()
  .meta({
    description:
      'Specifies the optional second part of the street address for the return address, for example Suite 100.',
  })

export type Street2Schema = z.infer<typeof Street2Schema>

export const Street3Schema = z
  .string()
  .meta({
    description:
      'Specifies the optional third part of the street address for the return address, for example c/o Jane Doe.',
  })

export type Street3Schema = z.infer<typeof Street3Schema>

export const GetShippingLabelInputSchema = z.object({
  jobIds: JobIdListSchema,
  name: NameSchema.exactOptional(),
  company: CompanySchema.exactOptional(),
  phoneNumber: PhoneNumberSchema.exactOptional(),
  country: CountrySchema.exactOptional(),
  stateOrProvince: StateOrProvinceSchema.exactOptional(),
  city: CitySchema.exactOptional(),
  postalCode: PostalCodeSchema.exactOptional(),
  street1: Street1Schema.exactOptional(),
  street2: Street2Schema.exactOptional(),
  street3: Street3Schema.exactOptional(),
  APIVersion: APIVersionSchema.exactOptional(),
})

export type GetShippingLabelInputSchema = z.infer<typeof GetShippingLabelInputSchema>

export const GetStatusInputSchema = z
  .object({ JobId: JobIdSchema, APIVersion: APIVersionSchema.exactOptional() })
  .meta({ description: 'Input structure for the GetStatus operation.' })

export type GetStatusInputSchema = z.infer<typeof GetStatusInputSchema>

export const MaxJobsSchema = z
  .int()
  .meta({
    description:
      'Sets the maximum number of jobs returned in the response. If there are additional jobs that were not returned because MaxJobs was exceeded, the response contains &lt;IsTruncated&gt;true&lt;/IsTruncated&gt;. To return the additional jobs, see Marker.',
  })

export type MaxJobsSchema = z.infer<typeof MaxJobsSchema>

export const MarkerSchema = z
  .string()
  .meta({
    description:
      'Specifies the JOBID to start after when listing the jobs created with your account. AWS Import/Export lists your jobs in reverse chronological order. See MaxJobs.',
  })

export type MarkerSchema = z.infer<typeof MarkerSchema>

export const ListJobsInputSchema = z
  .object({
    MaxJobs: MaxJobsSchema.exactOptional(),
    Marker: MarkerSchema.exactOptional(),
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the ListJobs operation.' })

export type ListJobsInputSchema = z.infer<typeof ListJobsInputSchema>

export const UpdateJobInputSchema = z
  .object({
    JobId: JobIdSchema,
    Manifest: ManifestSchema,
    JobType: JobTypeSchema,
    ValidateOnly: ValidateOnlySchema,
    APIVersion: APIVersionSchema.exactOptional(),
  })
  .meta({ description: 'Input structure for the UpateJob operation.' })

export type UpdateJobInputSchema = z.infer<typeof UpdateJobInputSchema>
