import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AccessCredentialSchema,
  AccountCreationRequestSchema,
  AccountListSchema,
  AccountSchema,
  AccountStatusSchema,
  AddAnalysisArchiveResultSchema,
  AnalysisArchiveRulesSchema,
  AnalysisArchiveTransitionRuleSchema,
  AnchoreErrorCodeSchema,
  AnchoreImageListSchema,
  AnchoreImageTagSummaryListSchema,
  ArchiveSummarySchema,
  ArchivedAnalysesSchema,
  ArchivedAnalysisSchema,
  ContentFilesResponseSchema,
  ContentJAVAPackageResponseSchema,
  ContentMalwareResponseSchema,
  ContentPackageResponseSchema,
  CredentialListSchema,
  DeleteImageResponseListSchema,
  DeleteImageResponseSchema,
  EventResponseSchema,
  EventTypesListSchema,
  EventsListSchema,
  FeedMetadataSchema,
  FeedSyncResultsSchema,
  FileContentSearchListSchema,
  GateSpecSchema,
  ImageAnalysisReferencesSchema,
  ImageImportContentResponseSchema,
  ImageImportOperationSchema,
  ImageImportsSchema,
  ImageSourceSchema,
  ImportContentDigestListSchema,
  ImportDescriptorSchema,
  ImportDistributionSchema,
  ImportPackageRelationshipSchema,
  ImportPackageSchema,
  ImportSchemaSchema,
  ImportSourceSchema,
  MetadataResponseSchema,
  PaginatedImageListSchema,
  PaginatedVulnerabilityListSchema,
  PaginatedVulnerableImageListSchema,
  PolicyBundleListSchema,
  PolicyBundleRecordSchema,
  PolicyBundleSchema,
  PolicyEvaluationListSchema,
  RegistryConfigurationListSchema,
  RetrievedFileListSchema,
  SecretSearchListSchema,
  ServiceListSchema,
  ServiceVersionSchema,
  StatusResponseSchema,
  SubscriptionListSchema,
  SubscriptionRequestSchema,
  SystemStatusResponseSchema,
  TokenResponseSchema,
  UserSchema,
  VulnerabilityResponseSchema,
} from './components'

export const contract = {
  get: oc
    .route({
      method: 'GET',
      path: '/',
      description: 'Simple status check',
      successDescription: "Version check response, returns the api version prefix (e.g. 'v1')",
    })
    .output(z.string()),
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Identity'],
      summary: 'List the account for the authenticated user',
      successDescription: "User details for caller's user",
    })
    .output(AccountSchema),
  getAccounts: oc
    .route({
      method: 'GET',
      path: '/accounts',
      tags: ['User Management'],
      summary: 'List user summaries. Only available to the system admin user.',
      successDescription: 'Accound summary listing',
    })
    .input(z.object({ state: z.enum(['enabled', 'disabled', 'deleting']).exactOptional() }))
    .output(AccountListSchema),
  postAccounts: oc
    .route({
      method: 'POST',
      path: '/accounts',
      tags: ['User Management'],
      summary: 'Create a new user. Only avaialble to admin user.',
      successDescription: 'Account Record',
    })
    .input(AccountCreationRequestSchema)
    .output(AccountSchema),
  getAccountsAccountname: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountname}',
      tags: ['User Management'],
      summary:
        'Get info about an user. Only available to admin user. Uses the main user Id, not a username.',
      successDescription: 'Get user information',
    })
    .input(z.object({ accountname: z.string() }))
    .output(AccountSchema),
  deleteAccountsAccountname: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountname}',
      tags: ['User Management'],
      summary:
        'Delete the specified account, only allowed if the account is in the disabled state. All users will be deleted along with the account and all resources will be garbage collected',
      successStatus: 204,
      successDescription: 'Successful deletion',
    })
    .input(z.object({ accountname: z.string() })),
  putAccountsAccountnameState: oc
    .route({
      method: 'PUT',
      path: '/accounts/{accountname}/state',
      tags: ['User Management'],
      summary:
        'Update the state of an account to either enabled or disabled. For deletion use the DELETE route',
      successDescription: 'Updated state of the account',
    })
    .input(
      z.object({
        accountname: z.string(),
        state: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the account' })
          .exactOptional(),
      }),
    )
    .output(AccountStatusSchema),
  getAccountsAccountnameUsers: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountname}/users',
      tags: ['User Management'],
      summary: 'List accounts for the user',
      successDescription: 'User listing',
    })
    .input(z.object({ accountname: z.string() }))
    .output(z.array(UserSchema).meta({ description: 'List of user credential records' })),
  postAccountsAccountnameUsers: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountname}/users',
      tags: ['User Management'],
      summary: 'Create a new user',
      successDescription: 'Credential summary',
    })
    .input(
      z.object({
        accountname: z.string(),
        password: z
          .string()
          .regex(/.{6,128}$/)
          .meta({
            description:
              'The initial password for the user, must be at least 6 characters, up to 128',
          }),
        username: z
          .string()
          .regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
          .meta({ description: 'The username to create' }),
      }),
    )
    .output(UserSchema),
  getAccountsAccountnameUsersUsername: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountname}/users/{username}',
      tags: ['User Management'],
      summary: 'Get a specific user in the specified account',
      successDescription: 'User record',
    })
    .input(z.object({ accountname: z.string(), username: z.string() }))
    .output(UserSchema),
  deleteAccountsAccountnameUsersUsername: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountname}/users/{username}',
      tags: ['User Management'],
      summary:
        'Delete a specific user credential by username of the credential. Cannot be the credential used to authenticate the request.',
      successStatus: 204,
      successDescription: 'Deleted credential',
    })
    .input(z.object({ accountname: z.string(), username: z.string() })),
  getAccountsAccountnameUsersUsernameCredentials: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountname}/users/{username}/credentials',
      tags: ['User Management'],
      summary: 'Get current credential summary',
      successDescription: 'User credential listing',
    })
    .input(z.object({ accountname: z.string(), username: z.string() }))
    .output(CredentialListSchema),
  postAccountsAccountnameUsersUsernameCredentials: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountname}/users/{username}/credentials',
      tags: ['User Management'],
      summary: 'add/replace credential',
      successDescription: 'Add a credential, overwritting if already exists',
    })
    .input(
      z.object({
        accountname: z.string(),
        username: z.string(),
        created_at: z
          .string()
          .meta({ description: 'The timestamp of creation of the credential' })
          .exactOptional(),
        type: z.literal('password').meta({ description: 'The type of credential' }),
        value: z.string().meta({ description: 'The credential value (e.g. the password)' }),
      }),
    )
    .output(UserSchema),
  deleteAccountsAccountnameUsersUsernameCredentials: oc
    .route({
      method: 'DELETE',
      path: '/accounts/{accountname}/users/{username}/credentials',
      tags: ['User Management'],
      summary: 'Delete a credential by type',
      successStatus: 204,
      successDescription: 'Successful deletion',
    })
    .input(
      z.object({
        accountname: z.string(),
        username: z.string(),
        credential_type: z.literal('password'),
      }),
    ),
  getArchives: oc
    .route({
      method: 'GET',
      path: '/archives',
      tags: ['Archives'],
      successDescription: 'Archive summary listing',
    })
    .output(ArchiveSummarySchema),
  getArchivesImages: oc
    .route({
      method: 'GET',
      path: '/archives/images',
      tags: ['Archives'],
      successDescription:
        'Image analysis archive listing for the requesting account (not the whole system)',
    })
    .output(ArchivedAnalysesSchema),
  postArchivesImages: oc
    .route({
      method: 'POST',
      path: '/archives/images',
      tags: ['Archives'],
      successDescription: 'Archive statuses',
    })
    .input(ImageAnalysisReferencesSchema)
    .output(AddAnalysisArchiveResultSchema),
  getArchivesImagesImageDigest: oc
    .route({
      method: 'GET',
      path: '/archives/images/{imageDigest}',
      tags: ['Archives'],
      description:
        'Returns the archive metadata record identifying the image and tags for the analysis in the archive.',
      successDescription: 'Archived Image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(ArchivedAnalysisSchema),
  deleteArchivesImagesImageDigest: oc
    .route({
      method: 'DELETE',
      path: '/archives/images/{imageDigest}',
      tags: ['Archives'],
      description: 'Performs a synchronous archive deletion',
      successDescription: 'ArchivdImageAnalysis successfully deleted',
    })
    .input(z.object({ imageDigest: z.string(), force: z.stringbool().exactOptional() })),
  getArchivesRules: oc
    .route({
      method: 'GET',
      path: '/archives/rules',
      tags: ['Archives'],
      successDescription: 'Archive transition rules',
    })
    .input(z.object({ system_global: z.stringbool().exactOptional() }))
    .output(AnalysisArchiveRulesSchema),
  postArchivesRules: oc
    .route({
      method: 'POST',
      path: '/archives/rules',
      tags: ['Archives'],
      successDescription: 'Archive transition rule',
    })
    .input(AnalysisArchiveTransitionRuleSchema)
    .output(AnalysisArchiveTransitionRuleSchema),
  getArchivesRulesRuleId: oc
    .route({
      method: 'GET',
      path: '/archives/rules/{ruleId}',
      tags: ['Archives'],
      successDescription: 'Archive transition rule',
    })
    .input(z.object({ ruleId: z.string() }))
    .output(AnalysisArchiveTransitionRuleSchema),
  deleteArchivesRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/archives/rules/{ruleId}',
      tags: ['Archives'],
      successDescription: 'Analysis archive rule succesfuly deleted',
    })
    .input(z.object({ ruleId: z.string() })),
  getEventTypes: oc
    .route({
      method: 'GET',
      path: '/event_types',
      tags: ['Events'],
      summary: 'List Event Types',
      description: 'Returns list of event types in the category hierarchy',
      successDescription: 'List of event types',
    })
    .output(EventTypesListSchema),
  getEvents: oc
    .route({
      method: 'GET',
      path: '/events',
      tags: ['Events'],
      summary: 'List Events',
      description:
        'Returns a paginated list of events in the descending order of their occurrence. Optional query parameters may be used for filtering results',
      successDescription: 'Paginated list of event records and the next token',
    })
    .input(
      z.object({
        source_servicename: z.string().exactOptional(),
        source_hostid: z.string().exactOptional(),
        event_type: z
          .string()
          .regex(/^[a-z0-9-_.*]+$/)
          .exactOptional(),
        resource_type: z.string().exactOptional(),
        resource_id: z.string().exactOptional(),
        level: z.string().exactOptional(),
        since: z.string().exactOptional(),
        before: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
      }),
    )
    .output(EventsListSchema),
  deleteEvents: oc
    .route({
      method: 'DELETE',
      path: '/events',
      tags: ['Events'],
      summary: 'Delete Events',
      description: 'Delete all or a subset of events filtered using the optional query parameters',
      successDescription: 'List of deleted event IDs',
    })
    .input(
      z.object({
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        level: z.string().exactOptional(),
      }),
    )
    .output(z.array(z.string())),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}',
      tags: ['Events'],
      summary: 'Get Event',
      description: 'Lookup an event by its event ID',
      successDescription: 'Single event record',
    })
    .input(z.object({ eventId: z.string() }))
    .output(EventResponseSchema),
  deleteEventsEventId: oc
    .route({
      method: 'DELETE',
      path: '/events/{eventId}',
      tags: ['Events'],
      summary: 'Delete Event',
      description: 'Delete an event by its event ID',
      successDescription: 'Delete success',
    })
    .input(z.object({ eventId: z.string() })),
  getHealth: oc.route({
    method: 'GET',
    path: '/health',
    description: 'Health check, returns 200 and no body if service is running',
    successDescription: 'Empty body on success',
  }),
  getImages: oc
    .route({
      method: 'GET',
      path: '/images',
      tags: ['Images'],
      summary: 'List all visible images',
      description: 'List all images visible to the user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        history: z.stringbool().exactOptional(),
        fulltag: z.string().exactOptional(),
        image_status: z.enum(['all', 'active', 'deleting']).default('active').exactOptional(),
        analysis_status: z
          .enum(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed'])
          .exactOptional(),
      }),
    )
    .output(AnchoreImageListSchema),
  postImages: oc
    .route({
      method: 'POST',
      path: '/images',
      tags: ['Images'],
      summary: 'Submit a new image for analysis by the engine',
      description: 'Creates a new analysis task that is executed asynchronously',
      successDescription: 'Successfully added image to analysis queue',
    })
    .input(
      z.object({
        force: z.stringbool().exactOptional(),
        autosubscribe: z.stringbool().exactOptional(),
        annotations: z
          .object({})
          .meta({
            description: 'Annotations to be associated with the added image in key/value form',
          })
          .exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
        digest: z
          .string()
          .meta({
            description:
              "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
        dockerfile: z
          .string()
          .regex(/^[a-zA-Z0-9+\/=]+$/)
          .meta({
            description:
              "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
          })
          .exactOptional(),
        image_type: z
          .string()
          .meta({
            description:
              'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
          })
          .exactOptional(),
        source: ImageSourceSchema.exactOptional(),
        tag: z
          .string()
          .meta({
            description:
              "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
          })
          .exactOptional(),
      }),
    )
    .output(AnchoreImageListSchema),
  deleteImages: oc
    .route({
      method: 'DELETE',
      path: '/images',
      tags: ['Images'],
      summary: 'Bulk mark images for deletion',
      description: 'Delete analysis for image digests in the list asynchronously',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        imageDigests: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        force: z.stringbool().exactOptional(),
      }),
    )
    .output(DeleteImageResponseListSchema),
  getImagesByIdImageId: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}',
      tags: ['Images'],
      summary: 'Lookup image by docker imageId',
      successDescription: 'Image lookup success',
    })
    .input(z.object({ imageId: z.string() }))
    .output(AnchoreImageListSchema),
  deleteImagesByIdImageId: oc
    .route({
      method: 'DELETE',
      path: '/images/by_id/{imageId}',
      tags: ['Images'],
      summary: 'Delete image by docker imageId',
      successDescription: 'Image deletion success',
    })
    .input(z.object({ imageId: z.string(), force: z.stringbool().exactOptional() }))
    .output(DeleteImageResponseSchema),
  getImagesByIdImageIdCheck: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/check',
      tags: ['Images'],
      summary: 'Check policy evaluation status for image',
      description: 'Get the policy evaluation for the given image',
      successDescription: 'Policy evaluation success',
    })
    .input(
      z.object({
        imageId: z.string(),
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.stringbool().exactOptional(),
        history: z.stringbool().exactOptional(),
      }),
    )
    .output(PolicyEvaluationListSchema),
  getImagesByIdImageIdContent: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content',
      tags: ['Images'],
      summary: 'List image content types',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageId: z.string() }))
    .output(z.array(z.string())),
  getImagesByIdImageIdContentFiles: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/files',
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageId: z.string() }))
    .output(ContentFilesResponseSchema),
  getImagesByIdImageIdContentJava: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/java',
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageId: z.string() }))
    .output(ContentJAVAPackageResponseSchema),
  getImagesByIdImageIdContentCtype: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/{ctype}',
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageId: z.string(), ctype: z.string() }))
    .output(ContentPackageResponseSchema),
  getImagesByIdImageIdVuln: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/vuln',
      tags: ['Images'],
      summary: 'Get vulnerability types',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(z.object({ imageId: z.string() }))
    .output(z.array(z.enum(['all', 'os', 'non-os']))),
  getImagesByIdImageIdVulnVtype: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/vuln/{vtype}',
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(z.object({ imageId: z.string(), vtype: z.string() }))
    .output(VulnerabilityResponseSchema),
  getImagesImageDigest: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}',
      tags: ['Images'],
      summary: 'Get image metadata',
      successDescription: 'Image lookup success',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(AnchoreImageListSchema),
  deleteImagesImageDigest: oc
    .route({
      method: 'DELETE',
      path: '/images/{imageDigest}',
      tags: ['Images'],
      summary: 'Delete an image analysis',
      successDescription: 'Image deletion success',
    })
    .input(z.object({ imageDigest: z.string(), force: z.stringbool().exactOptional() }))
    .output(DeleteImageResponseSchema),
  getImagesImageDigestArtifactsFileContentSearch: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/file_content_search',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(FileContentSearchListSchema),
  getImagesImageDigestArtifactsRetrievedFiles: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/retrieved_files',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(RetrievedFileListSchema),
  getImagesImageDigestArtifactsSecretSearch: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/secret_search',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(SecretSearchListSchema),
  getImagesImageDigestCheck: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/check',
      tags: ['Images'],
      summary: 'Check policy evaluation status for image',
      description: 'Get the policy evaluation for the given image',
      successDescription: 'Policy evaluation success',
    })
    .input(
      z.object({
        imageDigest: z.string(),
        policyId: z.string().exactOptional(),
        tag: z.string(),
        detail: z.stringbool().exactOptional(),
        history: z.stringbool().exactOptional(),
        interactive: z.stringbool().exactOptional(),
      }),
    )
    .output(PolicyEvaluationListSchema),
  getImagesImageDigestContent: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content',
      tags: ['Images'],
      summary: 'List image content types',
      successDescription: 'Content listing for the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.string())),
  getImagesImageDigestContentFiles: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/files',
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentFilesResponseSchema),
  getImagesImageDigestContentJava: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/java',
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentJAVAPackageResponseSchema),
  getImagesImageDigestContentMalware: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/malware',
      tags: ['Images'],
      summary: 'Get the content of an image by type malware',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(ContentMalwareResponseSchema),
  getImagesImageDigestContentCtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/{ctype}',
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      successDescription: 'Content of specified type from the image',
    })
    .input(z.object({ imageDigest: z.string(), ctype: z.string() }))
    .output(ContentPackageResponseSchema),
  getImagesImageDigestMetadata: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/metadata',
      tags: ['Images'],
      summary: 'List image metadata types',
      successDescription: 'Metadata listing for the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.string())),
  getImagesImageDigestMetadataMtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/metadata/{mtype}',
      tags: ['Images'],
      summary: 'Get the metadata of an image by type',
      successDescription: 'Metadata of specified type from the image',
    })
    .input(z.object({ imageDigest: z.string(), mtype: z.string() }))
    .output(MetadataResponseSchema),
  getImagesImageDigestSbomsNative: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/sboms/native',
      tags: ['Images'],
      summary: 'Get image sbom in the native Anchore format',
      successDescription: 'Image lookup success',
    })
    .input(z.object({ imageDigest: z.string() })),
  getImagesImageDigestVuln: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/vuln',
      tags: ['Images'],
      summary: 'Get vulnerability types',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(z.object({ imageDigest: z.string() }))
    .output(z.array(z.enum(['all', 'os', 'non-os']))),
  getImagesImageDigestVulnVtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/vuln/{vtype}',
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(
      z.object({
        imageDigest: z.string(),
        vtype: z.string(),
        force_refresh: z.stringbool().exactOptional(),
        vendor_only: z.stringbool().exactOptional(),
      }),
    )
    .output(VulnerabilityResponseSchema),
  postImportImages: oc
    .route({
      method: 'POST',
      path: '/import/images',
      tags: ['Import'],
      summary:
        'Import an anchore image tar.gz archive file. This is a deprecated API replaced by the "/imports/images" route',
      successDescription: 'Successfully imported image to the engine',
    })
    .output(AnchoreImageListSchema),
  getImportsImages: oc
    .route({
      method: 'GET',
      path: '/imports/images',
      tags: ['Imports'],
      summary: 'Lists in-progress imports',
      successDescription: 'success',
    })
    .output(ImageImportsSchema),
  postImportsImages: oc
    .route({
      method: 'POST',
      path: '/imports/images',
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      successDescription: 'success',
    })
    .output(ImageImportOperationSchema),
  getImportsImagesOperationId: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}',
      tags: ['Imports'],
      summary: 'Get detail on a single import',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportOperationSchema),
  deleteImportsImagesOperationId: oc
    .route({
      method: 'DELETE',
      path: '/imports/images/{operation_id}',
      tags: ['Imports'],
      summary: 'Invalidate operation ID so it can be garbage collected',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportOperationSchema),
  getImportsImagesOperationIdDockerfile: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/dockerfile',
      tags: ['Imports'],
      summary: 'List uploaded dockerfiles',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdDockerfile: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/dockerfile',
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdImageConfig: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/image_config',
      tags: ['Imports'],
      summary: 'List uploaded image configs',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdImageConfig: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/image_config',
      tags: ['Imports'],
      summary: 'Import a docker or OCI image config to associate with the image',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdManifest: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/manifest',
      tags: ['Imports'],
      summary: 'List uploaded image manifests',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdManifest: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/manifest',
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest to associate with the image',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdPackages: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/packages',
      tags: ['Imports'],
      summary: 'List uploaded package manifests',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdPackages: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/packages',
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      successDescription: 'success',
    })
    .input(
      z.object({
        operation_id: z.string(),
        artifactRelationships: z.array(ImportPackageRelationshipSchema).exactOptional(),
        artifacts: z.array(ImportPackageSchema),
        descriptor: ImportDescriptorSchema.exactOptional(),
        distro: ImportDistributionSchema,
        schema: ImportSchemaSchema.exactOptional(),
        source: ImportSourceSchema,
      }),
    )
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdParentManifest: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/parent_manifest',
      tags: ['Imports'],
      summary: 'List uploaded parent manifests (manifest lists for a tag)',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdParentManifest: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/parent_manifest',
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest list to associate with the image',
      successDescription: 'success',
    })
    .input(z.object({ operation_id: z.string() }))
    .output(ImageImportContentResponseSchema),
  postOauthToken: oc
    .route({
      method: 'POST',
      path: '/oauth/token',
      description:
        'Request a jwt token for subsequent operations, this request is authenticated with normal HTTP auth',
      successDescription: 'Resulting JWT token',
    })
    .output(TokenResponseSchema),
  getPolicies: oc
    .route({
      method: 'GET',
      path: '/policies',
      tags: ['Policies'],
      summary: 'List policies',
      description: 'List all saved policy bundles',
      successDescription: 'Policy listing',
    })
    .input(z.object({ detail: z.stringbool().exactOptional() }))
    .output(PolicyBundleListSchema),
  postPolicies: oc
    .route({
      method: 'POST',
      path: '/policies',
      tags: ['Policies'],
      summary: 'Add a new policy',
      description: 'Adds a new policy bundle to the system',
      successDescription: 'Saved bundle',
    })
    .input(PolicyBundleSchema)
    .output(PolicyBundleRecordSchema),
  getPoliciesPolicyId: oc
    .route({
      method: 'GET',
      path: '/policies/{policyId}',
      tags: ['Policies'],
      summary: 'Get specific policy',
      description: 'Get the policy bundle content',
      successDescription: 'A list with a single fetched policy bundle record',
    })
    .input(z.object({ policyId: z.string(), detail: z.stringbool().exactOptional() }))
    .output(PolicyBundleListSchema),
  putPoliciesPolicyId: oc
    .route({
      method: 'PUT',
      path: '/policies/{policyId}',
      tags: ['Policies'],
      summary: 'Update policy',
      description: 'Update/replace and existing policy',
      successDescription: 'A list with a single updated policy bundle record',
    })
    .input(
      z.object({
        policyId: z.string(),
        active: z.stringbool().exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        last_updated: z.iso.datetime({ offset: true }).exactOptional(),
        policy_source: z
          .string()
          .meta({ description: 'Source location of where the policy bundle originated' })
          .exactOptional(),
        policybundle: PolicyBundleSchema.exactOptional(),
        userId: z
          .string()
          .meta({ description: 'UserId of the user that owns the bundle' })
          .exactOptional(),
      }),
    )
    .output(PolicyBundleListSchema),
  deletePoliciesPolicyId: oc
    .route({
      method: 'DELETE',
      path: '/policies/{policyId}',
      tags: ['Policies'],
      summary: 'Delete policy',
      description: 'Delete the specified policy',
      successDescription: 'Delete success',
    })
    .input(z.object({ policyId: z.string() })),
  getQueryImagesByPackage: oc
    .route({
      method: 'GET',
      path: '/query/images/by_package',
      tags: ['Query'],
      summary: 'List of images containing given package',
      description: 'Filterable query interface to search for images containing specified package',
      successDescription: 'Image listing',
    })
    .input(
      z.object({
        name: z.string(),
        package_type: z.string().exactOptional(),
        version: z.string().exactOptional(),
        page: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PaginatedImageListSchema),
  getQueryImagesByVulnerability: oc
    .route({
      method: 'GET',
      path: '/query/images/by_vulnerability',
      tags: ['Query'],
      summary: 'List images vulnerable to the specific vulnerability ID.',
      description:
        'Returns a listing of images and their respective packages vulnerable to the given vulnerability ID',
      successDescription: 'Image lookup success',
    })
    .input(
      z.object({
        vulnerability_id: z.string(),
        namespace: z.string().exactOptional(),
        affected_package: z.string().exactOptional(),
        severity: z
          .enum(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical'])
          .exactOptional(),
        vendor_only: z.stringbool().default(true).exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(PaginatedVulnerableImageListSchema),
  getQueryVulnerabilities: oc
    .route({
      method: 'GET',
      path: '/query/vulnerabilities',
      tags: ['Query'],
      summary: 'Listing information about given vulnerability',
      description:
        'List (w/filters) vulnerability records known by the system, with affected packages information if present',
      successDescription: 'Vulnerability listing paginated',
    })
    .input(
      z.object({
        id: z.preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        ),
        affected_package: z.string().exactOptional(),
        affected_package_version: z.string().exactOptional(),
        page: z.string().default('1').exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        namespace: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(PaginatedVulnerabilityListSchema),
  getRegistries: oc
    .route({
      method: 'GET',
      path: '/registries',
      tags: ['Registries'],
      summary: 'List configured registries',
      description: 'List all configured registries the system can/will watch',
      successDescription: 'Registry listing',
    })
    .output(RegistryConfigurationListSchema),
  postRegistries: oc
    .route({
      method: 'POST',
      path: '/registries',
      tags: ['Registries'],
      summary: 'Add a new registry',
      description: 'Adds a new registry to the system',
      successDescription: 'Saved registry configuration',
    })
    .input(
      z.object({
        validate: z.stringbool().exactOptional(),
        registry: z
          .string()
          .meta({
            description:
              'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
          })
          .exactOptional(),
        registry_name: z
          .string()
          .meta({ description: 'human readable name associated with registry record' })
          .exactOptional(),
        registry_pass: z
          .string()
          .meta({ description: 'Password portion of credential to use for this registry' })
          .exactOptional(),
        registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
        registry_user: z
          .string()
          .meta({ description: 'Username portion of credential to use for this registry' })
          .exactOptional(),
        registry_verify: z
          .boolean()
          .meta({ description: 'Use TLS/SSL verification for the registry URL' })
          .exactOptional(),
      }),
    )
    .output(RegistryConfigurationListSchema),
  getRegistriesRegistry: oc
    .route({
      method: 'GET',
      path: '/registries/{registry}',
      tags: ['Registries'],
      summary: 'Get a specific registry configuration',
      description: 'Get information on a specific registry',
      successDescription: 'Registry configuration',
    })
    .input(z.object({ registry: z.string() }))
    .output(RegistryConfigurationListSchema),
  putRegistriesRegistry: oc
    .route({
      method: 'PUT',
      path: '/registries/{registry}',
      tags: ['Registries'],
      summary: 'Update/replace a registry configuration',
      description: 'Replaces an existing registry record with the given record',
      successDescription: 'Updated registry configuration',
    })
    .input(
      z.object({
        registry: z.string(),
        validate: z.stringbool().exactOptional(),
        registry_name: z
          .string()
          .meta({ description: 'human readable name associated with registry record' })
          .exactOptional(),
        registry_pass: z
          .string()
          .meta({ description: 'Password portion of credential to use for this registry' })
          .exactOptional(),
        registry_type: z.string().meta({ description: 'Type of registry' }).exactOptional(),
        registry_user: z
          .string()
          .meta({ description: 'Username portion of credential to use for this registry' })
          .exactOptional(),
        registry_verify: z
          .boolean()
          .meta({ description: 'Use TLS/SSL verification for the registry URL' })
          .exactOptional(),
      }),
    )
    .output(RegistryConfigurationListSchema),
  deleteRegistriesRegistry: oc
    .route({
      method: 'DELETE',
      path: '/registries/{registry}',
      tags: ['Registries'],
      summary: 'Delete a registry configuration',
      description:
        'Delete a registry configuration record from the system. Does not remove any images.',
      successDescription: 'Delete success',
    })
    .input(z.object({ registry: z.string() })),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/repositories',
      tags: ['Repository Credentials'],
      summary: 'Add repository to watch',
      successDescription: 'Repository and discovered tags added',
    })
    .input(
      z.object({
        repository: z.string(),
        autosubscribe: z.stringbool().exactOptional(),
        dryrun: z.stringbool().exactOptional(),
      }),
    )
    .output(SubscriptionListSchema),
  getStatus: oc
    .route({
      method: 'GET',
      path: '/status',
      tags: ['System'],
      summary: 'Service status',
      description: 'Get the API service status',
      successDescription: 'Status listing',
    })
    .output(StatusResponseSchema),
  getSubscriptions: oc
    .route({
      method: 'GET',
      path: '/subscriptions',
      tags: ['Subscriptions'],
      summary: 'List all subscriptions',
      successDescription: 'Subscription listing',
    })
    .input(
      z.object({
        subscription_key: z.string().exactOptional(),
        subscription_type: z.string().exactOptional(),
      }),
    )
    .output(SubscriptionListSchema),
  postSubscriptions: oc
    .route({
      method: 'POST',
      path: '/subscriptions',
      tags: ['Subscriptions'],
      summary: 'Add a subscription of a specific type',
      description: 'Create a new subscription to watch a tag and get notifications of changes',
      successDescription: 'Subscription add success',
    })
    .input(SubscriptionRequestSchema)
    .output(SubscriptionListSchema),
  getSubscriptionsSubscriptionId: oc
    .route({
      method: 'GET',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Get a specific subscription set',
      successDescription: 'Filtered subscription list by type',
    })
    .input(z.object({ subscriptionId: z.string() }))
    .output(SubscriptionListSchema),
  putSubscriptionsSubscriptionId: oc
    .route({
      method: 'PUT',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Update an existing and specific subscription',
      successDescription: 'Subscription add success',
    })
    .input(
      z.object({
        subscriptionId: z.string(),
        active: z
          .boolean()
          .meta({ description: 'Toggle the subscription processing on or off' })
          .exactOptional(),
        subscription_value: z
          .string()
          .nullable()
          .meta({ description: 'The new subscription value, e.g. the new tag to be subscribed to' })
          .exactOptional(),
      }),
    )
    .output(SubscriptionListSchema),
  deleteSubscriptionsSubscriptionId: oc
    .route({
      method: 'DELETE',
      path: '/subscriptions/{subscriptionId}',
      tags: ['Subscriptions'],
      summary: 'Delete subscriptions of a specific type',
      successDescription: 'Delete success',
    })
    .input(z.object({ subscriptionId: z.string() })),
  getSummariesImagetags: oc
    .route({
      method: 'GET',
      path: '/summaries/imagetags',
      tags: ['Summaries'],
      summary: 'List all visible image digests and tags',
      description: 'List all image tags visible to the user',
      successDescription: 'successful operation',
    })
    .input(
      z.object({
        image_status: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.enum(['all', 'active', 'deleting'])),
              )
              .default(['active']),
          )
          .exactOptional(),
      }),
    )
    .output(AnchoreImageTagSummaryListSchema),
  getSystem: oc
    .route({
      method: 'GET',
      path: '/system',
      tags: ['System'],
      summary: 'System status',
      description: 'Get the system status including queue lengths',
      successDescription: 'Status listing',
    })
    .output(SystemStatusResponseSchema),
  getSystemErrorCodes: oc
    .route({
      method: 'GET',
      path: '/system/error_codes',
      tags: ['System'],
      summary: 'Describe anchore engine error codes.',
      description: 'Describe anchore engine error codes.',
      successDescription: 'Error Codes Description',
    })
    .output(
      z.array(AnchoreErrorCodeSchema).meta({ description: 'List of Error Code Descriptions' }),
    ),
  getSystemFeeds: oc
    .route({
      method: 'GET',
      path: '/system/feeds',
      tags: ['System'],
      summary: 'list feeds operations and information',
      description:
        'Return a list of feed and their groups along with update and record count information. This data reflects the state of the policy engine, not the upstream feed service itself.',
      successDescription: 'success',
    })
    .output(z.array(FeedMetadataSchema)),
  postSystemFeeds: oc
    .route({
      method: 'POST',
      path: '/system/feeds',
      tags: ['System'],
      summary: 'trigger feeds operations',
      description:
        'Execute a synchronous feed sync operation. The response will block until complete, then return the result summary.',
      successDescription: 'Feeds operation success',
    })
    .input(
      z.object({ flush: z.stringbool().exactOptional(), sync: z.stringbool().exactOptional() }),
    )
    .output(FeedSyncResultsSchema),
  putSystemFeedsFeed: oc
    .route({
      method: 'PUT',
      path: '/system/feeds/{feed}',
      tags: ['System'],
      description: 'Disable the feed so that it does not sync on subsequent sync operations',
      successDescription: 'FeedInfo',
    })
    .input(z.object({ feed: z.string(), enabled: z.stringbool() }))
    .output(FeedMetadataSchema),
  deleteSystemFeedsFeed: oc
    .route({
      method: 'DELETE',
      path: '/system/feeds/{feed}',
      tags: ['System'],
      description: 'Delete the groups and data for the feed and disable the feed itself',
      successDescription: 'Successfully deleted',
    })
    .input(z.object({ feed: z.string() })),
  putSystemFeedsFeedGroup: oc
    .route({
      method: 'PUT',
      path: '/system/feeds/{feed}/{group}',
      tags: ['System'],
      description: 'Disable a specific group within a feed to not sync',
      successDescription: 'FeedInfo listing',
    })
    .input(z.object({ feed: z.string(), group: z.string(), enabled: z.stringbool() }))
    .output(z.array(FeedMetadataSchema)),
  deleteSystemFeedsFeedGroup: oc
    .route({
      method: 'DELETE',
      path: '/system/feeds/{feed}/{group}',
      tags: ['System'],
      description: 'Delete the group data and disable the group itself',
      successDescription: 'Successfully deleted',
    })
    .input(z.object({ feed: z.string(), group: z.string() })),
  getSystemPolicySpec: oc
    .route({
      method: 'GET',
      path: '/system/policy_spec',
      tags: ['System'],
      summary: 'Describe the policy language spec implemented by this service.',
      description: 'Get the policy language spec for this service',
      successDescription: 'Policy Language Description',
    })
    .output(z.array(GateSpecSchema).meta({ description: 'List of Gate specifications' })),
  getSystemServices: oc
    .route({
      method: 'GET',
      path: '/system/services',
      tags: ['System'],
      summary: 'List system services',
      successDescription: 'Service listing',
    })
    .output(ServiceListSchema),
  getSystemServicesServicename: oc
    .route({
      method: 'GET',
      path: '/system/services/{servicename}',
      tags: ['System'],
      summary: 'Get a service configuration and state',
      successDescription: 'Service Info',
    })
    .input(z.object({ servicename: z.string() }))
    .output(ServiceListSchema),
  getSystemServicesServicenameHostid: oc
    .route({
      method: 'GET',
      path: '/system/services/{servicename}/{hostid}',
      tags: ['System'],
      summary: 'Get service config for a specific host',
      successDescription: 'Listing of registered services',
    })
    .input(z.object({ servicename: z.string(), hostid: z.string() }))
    .output(ServiceListSchema),
  deleteSystemServicesServicenameHostid: oc
    .route({
      method: 'DELETE',
      path: '/system/services/{servicename}/{hostid}',
      tags: ['System'],
      summary: 'Delete the service config',
      successDescription: 'Delete success',
    })
    .input(z.object({ servicename: z.string(), hostid: z.string() })),
  postSystemWebhooksWebhookTypeTest: oc
    .route({
      method: 'POST',
      path: '/system/webhooks/{webhook_type}/test',
      tags: ['System'],
      summary: 'Adds the capabilities to test a webhook delivery for the given notification type',
      description:
        'Loads the Webhook configuration for webhook_type, and sends the notification out as a test',
      successDescription:
        'The Webhook was sent successfully. Schemas may be found under Models (PolicyEvalNotification, TagUpdateNotification, VulnUpdateNotification, AnalysisUpdateNotification)',
    })
    .input(
      z.object({
        webhook_type: z.string(),
        notification_type: z
          .enum(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval'])
          .default('tag_update')
          .exactOptional(),
      }),
    ),
  getUser: oc
    .route({
      method: 'GET',
      path: '/user',
      tags: ['Identity'],
      summary: 'List authenticated user info',
      successDescription: "User details for caller's user",
    })
    .output(UserSchema),
  getUserCredentials: oc
    .route({
      method: 'GET',
      path: '/user/credentials',
      tags: ['Identity'],
      summary: 'Get current credential summary',
      successDescription: 'User credential listing',
    })
    .output(CredentialListSchema),
  postUserCredentials: oc
    .route({
      method: 'POST',
      path: '/user/credentials',
      tags: ['Identity'],
      summary: 'add/replace credential',
      successDescription: 'Add a credential, overwritting if already exists',
    })
    .input(AccessCredentialSchema)
    .output(UserSchema),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      description: 'Returns the version object for the service, including db schema version info',
      successDescription: 'Version object describing version state',
    })
    .output(ServiceVersionSchema),
}
