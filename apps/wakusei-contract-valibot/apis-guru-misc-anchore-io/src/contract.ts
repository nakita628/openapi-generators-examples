import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.string()),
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
    .input(v.object({ state: v.optional(v.picklist(['enabled', 'disabled', 'deleting'])) }))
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
    .input(v.object({ accountname: v.string() }))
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
    .input(v.object({ accountname: v.string() })),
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
      v.object({
        accountname: v.string(),
        state: v.optional(
          v.pipe(v.picklist(['enabled', 'disabled']), v.description('The status of the account')),
        ),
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
    .input(v.object({ accountname: v.string() }))
    .output(v.pipe(v.array(UserSchema), v.description('List of user credential records'))),
  postAccountsAccountnameUsers: oc
    .route({
      method: 'POST',
      path: '/accounts/{accountname}/users',
      tags: ['User Management'],
      summary: 'Create a new user',
      successDescription: 'Credential summary',
    })
    .input(
      v.object({
        accountname: v.string(),
        password: v.pipe(
          v.pipe(v.string(), v.regex(/.{6,128}$/)),
          v.description(
            'The initial password for the user, must be at least 6 characters, up to 128',
          ),
        ),
        username: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)),
          v.description('The username to create'),
        ),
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
    .input(v.object({ accountname: v.string(), username: v.string() }))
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
    .input(v.object({ accountname: v.string(), username: v.string() })),
  getAccountsAccountnameUsersUsernameCredentials: oc
    .route({
      method: 'GET',
      path: '/accounts/{accountname}/users/{username}/credentials',
      tags: ['User Management'],
      summary: 'Get current credential summary',
      successDescription: 'User credential listing',
    })
    .input(v.object({ accountname: v.string(), username: v.string() }))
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
      v.object({
        accountname: v.string(),
        username: v.string(),
        created_at: v.optional(
          v.pipe(v.string(), v.description('The timestamp of creation of the credential')),
        ),
        type: v.pipe(v.literal('password'), v.description('The type of credential')),
        value: v.pipe(v.string(), v.description('The credential value (e.g. the password)')),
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
      v.object({
        accountname: v.string(),
        username: v.string(),
        credential_type: v.literal('password'),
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
    .input(v.object({ imageDigest: v.string() }))
    .output(ArchivedAnalysisSchema),
  deleteArchivesImagesImageDigest: oc
    .route({
      method: 'DELETE',
      path: '/archives/images/{imageDigest}',
      tags: ['Archives'],
      description: 'Performs a synchronous archive deletion',
      successDescription: 'ArchivdImageAnalysis successfully deleted',
    })
    .input(
      v.object({
        imageDigest: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getArchivesRules: oc
    .route({
      method: 'GET',
      path: '/archives/rules',
      tags: ['Archives'],
      successDescription: 'Archive transition rules',
    })
    .input(
      v.object({
        system_global: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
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
    .input(v.object({ ruleId: v.string() }))
    .output(AnalysisArchiveTransitionRuleSchema),
  deleteArchivesRulesRuleId: oc
    .route({
      method: 'DELETE',
      path: '/archives/rules/{ruleId}',
      tags: ['Archives'],
      successDescription: 'Analysis archive rule succesfuly deleted',
    })
    .input(v.object({ ruleId: v.string() })),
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
      v.object({
        source_servicename: v.optional(v.string()),
        source_hostid: v.optional(v.string()),
        event_type: v.optional(v.pipe(v.string(), v.regex(/^[a-z0-9-_.*]+$/))),
        resource_type: v.optional(v.string()),
        resource_id: v.optional(v.string()),
        level: v.optional(v.string()),
        since: v.optional(v.string()),
        before: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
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
      v.object({
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        level: v.optional(v.string()),
      }),
    )
    .output(v.array(v.string())),
  getEventsEventId: oc
    .route({
      method: 'GET',
      path: '/events/{eventId}',
      tags: ['Events'],
      summary: 'Get Event',
      description: 'Lookup an event by its event ID',
      successDescription: 'Single event record',
    })
    .input(v.object({ eventId: v.string() }))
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
    .input(v.object({ eventId: v.string() })),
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
      v.object({
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        fulltag: v.optional(v.string()),
        image_status: v.optional(v.optional(v.picklist(['all', 'active', 'deleting']), 'active')),
        analysis_status: v.optional(
          v.picklist(['not_analyzed', 'analyzed', 'analyzing', 'analysis_failed']),
        ),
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
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        autosubscribe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        annotations: v.optional(
          v.pipe(
            v.object({}),
            v.description('Annotations to be associated with the added image in key/value form'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
            ),
          ),
        ),
        digest: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
            ),
          ),
        ),
        dockerfile: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[a-zA-Z0-9+\/=]+$/)),
            v.description(
              "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
            ),
          ),
        ),
        image_type: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
            ),
          ),
        ),
        source: v.optional(ImageSourceSchema),
        tag: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
            ),
          ),
        ),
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
      v.object({
        imageDigests: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ imageId: v.string() }))
    .output(AnchoreImageListSchema),
  deleteImagesByIdImageId: oc
    .route({
      method: 'DELETE',
      path: '/images/by_id/{imageId}',
      tags: ['Images'],
      summary: 'Delete image by docker imageId',
      successDescription: 'Image deletion success',
    })
    .input(
      v.object({
        imageId: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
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
      v.object({
        imageId: v.string(),
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ imageId: v.string() }))
    .output(v.array(v.string())),
  getImagesByIdImageIdContentFiles: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/files',
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageId: v.string() }))
    .output(ContentFilesResponseSchema),
  getImagesByIdImageIdContentJava: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/java',
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageId: v.string() }))
    .output(ContentJAVAPackageResponseSchema),
  getImagesByIdImageIdContentCtype: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/content/{ctype}',
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageId: v.string(), ctype: v.string() }))
    .output(ContentPackageResponseSchema),
  getImagesByIdImageIdVuln: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/vuln',
      tags: ['Images'],
      summary: 'Get vulnerability types',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(v.object({ imageId: v.string() }))
    .output(v.array(v.picklist(['all', 'os', 'non-os']))),
  getImagesByIdImageIdVulnVtype: oc
    .route({
      method: 'GET',
      path: '/images/by_id/{imageId}/vuln/{vtype}',
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(v.object({ imageId: v.string(), vtype: v.string() }))
    .output(VulnerabilityResponseSchema),
  getImagesImageDigest: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}',
      tags: ['Images'],
      summary: 'Get image metadata',
      successDescription: 'Image lookup success',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(AnchoreImageListSchema),
  deleteImagesImageDigest: oc
    .route({
      method: 'DELETE',
      path: '/images/{imageDigest}',
      tags: ['Images'],
      summary: 'Delete an image analysis',
      successDescription: 'Image deletion success',
    })
    .input(
      v.object({
        imageDigest: v.string(),
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(DeleteImageResponseSchema),
  getImagesImageDigestArtifactsFileContentSearch: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/file_content_search',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(FileContentSearchListSchema),
  getImagesImageDigestArtifactsRetrievedFiles: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/retrieved_files',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(RetrievedFileListSchema),
  getImagesImageDigestArtifactsSecretSearch: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/artifacts/secret_search',
      summary: 'Return a list of analyzer artifacts of the specified type',
      successDescription: 'List of file metadata objects',
    })
    .input(v.object({ imageDigest: v.string() }))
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
      v.object({
        imageDigest: v.string(),
        policyId: v.optional(v.string()),
        tag: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        history: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        interactive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.string())),
  getImagesImageDigestContentFiles: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/files',
      tags: ['Images'],
      summary: 'Get the content of an image by type files',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentFilesResponseSchema),
  getImagesImageDigestContentJava: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/java',
      tags: ['Images'],
      summary: 'Get the content of an image by type java',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentJAVAPackageResponseSchema),
  getImagesImageDigestContentMalware: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/malware',
      tags: ['Images'],
      summary: 'Get the content of an image by type malware',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(ContentMalwareResponseSchema),
  getImagesImageDigestContentCtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/content/{ctype}',
      tags: ['Images'],
      summary: 'Get the content of an image by type',
      successDescription: 'Content of specified type from the image',
    })
    .input(v.object({ imageDigest: v.string(), ctype: v.string() }))
    .output(ContentPackageResponseSchema),
  getImagesImageDigestMetadata: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/metadata',
      tags: ['Images'],
      summary: 'List image metadata types',
      successDescription: 'Metadata listing for the image',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.string())),
  getImagesImageDigestMetadataMtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/metadata/{mtype}',
      tags: ['Images'],
      summary: 'Get the metadata of an image by type',
      successDescription: 'Metadata of specified type from the image',
    })
    .input(v.object({ imageDigest: v.string(), mtype: v.string() }))
    .output(MetadataResponseSchema),
  getImagesImageDigestSbomsNative: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/sboms/native',
      tags: ['Images'],
      summary: 'Get image sbom in the native Anchore format',
      successDescription: 'Image lookup success',
    })
    .input(v.object({ imageDigest: v.string() })),
  getImagesImageDigestVuln: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/vuln',
      tags: ['Images'],
      summary: 'Get vulnerability types',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(v.object({ imageDigest: v.string() }))
    .output(v.array(v.picklist(['all', 'os', 'non-os']))),
  getImagesImageDigestVulnVtype: oc
    .route({
      method: 'GET',
      path: '/images/{imageDigest}/vuln/{vtype}',
      tags: ['Images'],
      summary: 'Get vulnerabilities by type',
      successDescription: 'Vulnerability listing for the image',
    })
    .input(
      v.object({
        imageDigest: v.string(),
        vtype: v.string(),
        force_refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        vendor_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportOperationSchema),
  deleteImportsImagesOperationId: oc
    .route({
      method: 'DELETE',
      path: '/imports/images/{operation_id}',
      tags: ['Imports'],
      summary: 'Invalidate operation ID so it can be garbage collected',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportOperationSchema),
  getImportsImagesOperationIdDockerfile: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/dockerfile',
      tags: ['Imports'],
      summary: 'List uploaded dockerfiles',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdDockerfile: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/dockerfile',
      tags: ['Imports'],
      summary: 'Begin the import of an image analyzed by Syft into the system',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdImageConfig: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/image_config',
      tags: ['Imports'],
      summary: 'List uploaded image configs',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdImageConfig: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/image_config',
      tags: ['Imports'],
      summary: 'Import a docker or OCI image config to associate with the image',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdManifest: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/manifest',
      tags: ['Imports'],
      summary: 'List uploaded image manifests',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdManifest: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/manifest',
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest to associate with the image',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
    .output(ImageImportContentResponseSchema),
  getImportsImagesOperationIdPackages: oc
    .route({
      method: 'GET',
      path: '/imports/images/{operation_id}/packages',
      tags: ['Imports'],
      summary: 'List uploaded package manifests',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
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
      v.object({
        operation_id: v.string(),
        artifactRelationships: v.optional(v.array(ImportPackageRelationshipSchema)),
        artifacts: v.array(ImportPackageSchema),
        descriptor: v.optional(ImportDescriptorSchema),
        distro: ImportDistributionSchema,
        schema: v.optional(ImportSchemaSchema),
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
    .input(v.object({ operation_id: v.string() }))
    .output(ImportContentDigestListSchema),
  postImportsImagesOperationIdParentManifest: oc
    .route({
      method: 'POST',
      path: '/imports/images/{operation_id}/parent_manifest',
      tags: ['Imports'],
      summary: 'Import a docker or OCI distribution manifest list to associate with the image',
      successDescription: 'success',
    })
    .input(v.object({ operation_id: v.string() }))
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
    .input(
      v.object({
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        policyId: v.string(),
        detail: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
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
      v.object({
        policyId: v.string(),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        last_updated: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        policy_source: v.optional(
          v.pipe(
            v.string(),
            v.description('Source location of where the policy bundle originated'),
          ),
        ),
        policybundle: v.optional(PolicyBundleSchema),
        userId: v.optional(
          v.pipe(v.string(), v.description('UserId of the user that owns the bundle')),
        ),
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
    .input(v.object({ policyId: v.string() })),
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
      v.object({
        name: v.string(),
        package_type: v.optional(v.string()),
        version: v.optional(v.string()),
        page: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        vulnerability_id: v.string(),
        namespace: v.optional(v.string()),
        affected_package: v.optional(v.string()),
        severity: v.optional(
          v.picklist(['Unknown', 'Negligible', 'Low', 'Medium', 'High', 'Critical']),
        ),
        vendor_only: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        id: v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        affected_package: v.optional(v.string()),
        affected_package_version: v.optional(v.string()),
        page: v.optional(v.optional(v.string(), '1')),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        namespace: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        registry: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
            ),
          ),
        ),
        registry_name: v.optional(
          v.pipe(v.string(), v.description('human readable name associated with registry record')),
        ),
        registry_pass: v.optional(
          v.pipe(
            v.string(),
            v.description('Password portion of credential to use for this registry'),
          ),
        ),
        registry_type: v.optional(v.pipe(v.string(), v.description('Type of registry'))),
        registry_user: v.optional(
          v.pipe(
            v.string(),
            v.description('Username portion of credential to use for this registry'),
          ),
        ),
        registry_verify: v.optional(
          v.pipe(v.boolean(), v.description('Use TLS/SSL verification for the registry URL')),
        ),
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
    .input(v.object({ registry: v.string() }))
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
      v.object({
        registry: v.string(),
        validate: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        registry_name: v.optional(
          v.pipe(v.string(), v.description('human readable name associated with registry record')),
        ),
        registry_pass: v.optional(
          v.pipe(
            v.string(),
            v.description('Password portion of credential to use for this registry'),
          ),
        ),
        registry_type: v.optional(v.pipe(v.string(), v.description('Type of registry'))),
        registry_user: v.optional(
          v.pipe(
            v.string(),
            v.description('Username portion of credential to use for this registry'),
          ),
        ),
        registry_verify: v.optional(
          v.pipe(v.boolean(), v.description('Use TLS/SSL verification for the registry URL')),
        ),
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
    .input(v.object({ registry: v.string() })),
  postRepositories: oc
    .route({
      method: 'POST',
      path: '/repositories',
      tags: ['Repository Credentials'],
      summary: 'Add repository to watch',
      successDescription: 'Repository and discovered tags added',
    })
    .input(
      v.object({
        repository: v.string(),
        autosubscribe: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dryrun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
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
      v.object({
        subscription_key: v.optional(v.string()),
        subscription_type: v.optional(v.string()),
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
    .input(v.object({ subscriptionId: v.string() }))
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
      v.object({
        subscriptionId: v.string(),
        active: v.optional(
          v.pipe(v.boolean(), v.description('Toggle the subscription processing on or off')),
        ),
        subscription_value: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The new subscription value, e.g. the new tag to be subscribed to'),
          ),
        ),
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
    .input(v.object({ subscriptionId: v.string() })),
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
      v.object({
        image_status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.picklist(['all', 'active', 'deleting'])),
              ),
              ['active'],
            ),
          ),
        ),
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
      v.pipe(v.array(AnchoreErrorCodeSchema), v.description('List of Error Code Descriptions')),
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
    .output(v.array(FeedMetadataSchema)),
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
      v.object({
        flush: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        sync: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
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
    .input(
      v.object({
        feed: v.string(),
        enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    )
    .output(FeedMetadataSchema),
  deleteSystemFeedsFeed: oc
    .route({
      method: 'DELETE',
      path: '/system/feeds/{feed}',
      tags: ['System'],
      description: 'Delete the groups and data for the feed and disable the feed itself',
      successDescription: 'Successfully deleted',
    })
    .input(v.object({ feed: v.string() })),
  putSystemFeedsFeedGroup: oc
    .route({
      method: 'PUT',
      path: '/system/feeds/{feed}/{group}',
      tags: ['System'],
      description: 'Disable a specific group within a feed to not sync',
      successDescription: 'FeedInfo listing',
    })
    .input(
      v.object({
        feed: v.string(),
        group: v.string(),
        enabled: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    )
    .output(v.array(FeedMetadataSchema)),
  deleteSystemFeedsFeedGroup: oc
    .route({
      method: 'DELETE',
      path: '/system/feeds/{feed}/{group}',
      tags: ['System'],
      description: 'Delete the group data and disable the group itself',
      successDescription: 'Successfully deleted',
    })
    .input(v.object({ feed: v.string(), group: v.string() })),
  getSystemPolicySpec: oc
    .route({
      method: 'GET',
      path: '/system/policy_spec',
      tags: ['System'],
      summary: 'Describe the policy language spec implemented by this service.',
      description: 'Get the policy language spec for this service',
      successDescription: 'Policy Language Description',
    })
    .output(v.pipe(v.array(GateSpecSchema), v.description('List of Gate specifications'))),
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
    .input(v.object({ servicename: v.string() }))
    .output(ServiceListSchema),
  getSystemServicesServicenameHostid: oc
    .route({
      method: 'GET',
      path: '/system/services/{servicename}/{hostid}',
      tags: ['System'],
      summary: 'Get service config for a specific host',
      successDescription: 'Listing of registered services',
    })
    .input(v.object({ servicename: v.string(), hostid: v.string() }))
    .output(ServiceListSchema),
  deleteSystemServicesServicenameHostid: oc
    .route({
      method: 'DELETE',
      path: '/system/services/{servicename}/{hostid}',
      tags: ['System'],
      summary: 'Delete the service config',
      successDescription: 'Delete success',
    })
    .input(v.object({ servicename: v.string(), hostid: v.string() })),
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
      v.object({
        webhook_type: v.string(),
        notification_type: v.optional(
          v.optional(
            v.picklist(['tag_update', 'analysis_update', 'vuln_update', 'policy_eval']),
            'tag_update',
          ),
        ),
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
