import { type } from 'arktype'

export const AccessCredentialSchema = type({
  'created_at?': type('string').describe('The timestamp of creation of the credential'),
  type: type("'password'").describe('The type of credential'),
  value: type('string').describe('The credential value (e.g. the password)'),
}).describe(
  "A login credential mapped to a user identity. For password credentials, the username to present for Basic auth is the user's username from the user record",
)

export type AccessCredentialSchema = typeof AccessCredentialSchema.infer

export const AccountSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the account was created'),
  'email?': type('string').describe('Optional email address associated with the account'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp of the last update to the account metadata itself (not users or creds)',
  ),
  name: type('string').describe('The account identifier, not updatable after creation'),
  'state?': type("'enabled' | 'disabled' | 'deleting'").describe(
    'State of the account. Disabled accounts prevent member users from logging in, deleting accounts are disabled and pending deletion and will be removed once all owned resources are garbage collected by the system',
  ),
  'type?': type("'user' | 'admin' | 'service'").describe(
    "The user type (admin vs user). If not specified in a POST request, 'user' is default",
  ),
}).describe('Account information')

export type AccountSchema = typeof AccountSchema.infer

export const AccountCreationRequestSchema = type({
  'email?': type('string')
    .and(
      /[a-z0-9!#$%&'*+\/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
    )
    .describe('An optional email to associate with the account for contact purposes'),
  name: type('string')
    .and(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
    .describe(
      'The account name to use. This will identify the account and must be globally unique in the system.',
    ),
}).describe('An account to create/add to the system. If already exists will return 400.')

export type AccountCreationRequestSchema = typeof AccountCreationRequestSchema.infer

export const AccountListSchema = type(AccountSchema).array()

export type AccountListSchema = typeof AccountListSchema.infer

export const AccountStatusSchema = type({
  'state?': type("'enabled' | 'disabled'").describe('The status of the account'),
}).describe('A summary of account status')

export type AccountStatusSchema = typeof AccountStatusSchema.infer

export const AnalysisArchiveAddResultSchema = type({
  'detail?': type('string').describe('Details on the status, e.g. the error message'),
  'digest?': type('string').describe('The image digest requested to be added'),
  'status?': type("'archived' | 'archiving' | 'error'").describe(
    "The status of the archive add operation. Typically either 'archived' or 'error'",
  ),
}).describe('The result of adding a single digest to the archive')

export type AnalysisArchiveAddResultSchema = typeof AnalysisArchiveAddResultSchema.infer

export const AddAnalysisArchiveResultSchema = type(AnalysisArchiveAddResultSchema)
  .array()
  .describe('List of analysis archive add results')

export type AddAnalysisArchiveResultSchema = typeof AddAnalysisArchiveResultSchema.infer

export const ImageSelectorSchema = type({
  'registry?': type('string').describe(
    'The registry section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "docker.io"',
  ),
  'repository?': type('string').describe(
    'The repository section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "anchore/anchore-engine"',
  ),
  'tag?': type('string').describe(
    'The tag-only section of a pull string. e.g. with "docker.io/anchore/anchore-engine:latest", this is "latest"',
  ),
}).describe(
  'A set of selection criteria to match an image by a tagged pullstring based on its components, with regex support in each field',
)

export type ImageSelectorSchema = typeof ImageSelectorSchema.infer

export const AnalysisArchiveTransitionRuleExcludeSchema = type({
  'expiration_days?': type('number.integer').describe(
    'How long the image selected will be excluded from the archive transition',
  ),
  'selector?': ImageSelectorSchema,
}).describe('Which Images to exclude from auto-archiving logic')

export type AnalysisArchiveTransitionRuleExcludeSchema =
  typeof AnalysisArchiveTransitionRuleExcludeSchema.infer

export const AnalysisArchiveTransitionRuleSchema = type({
  'analysis_age_days?': type('number.integer').describe(
    'Matches if the analysis is strictly older than this number of days',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'exclude?': AnalysisArchiveTransitionRuleExcludeSchema,
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'max_images_per_account?': type('number.integer').describe(
    'This is the maximum number of image analyses an account can have. Can only be set on system_global rules',
  ),
  'rule_id?': type('string').describe('Unique identifier for archive rule'),
  'selector?': ImageSelectorSchema,
  'system_global?': type('boolean').describe(
    'True if the rule applies to all accounts in the system. This is only available to admin users to update/modify, but all users with permission to list rules can see them',
  ),
  'tag_versions_newer?': type('number.integer').describe(
    'Number of images mapped to the tag that are newer',
  ),
  transition: type("'archive' | 'delete'").describe(
    'The type of transition to make. If "archive", then archive an image from the working set and remove it from the working set. If "delete", then match against archived images and delete from the archive if match.',
  ),
}).describe('A rule for auto-archiving image analysis by time and/or tag-history')

export type AnalysisArchiveTransitionRuleSchema = typeof AnalysisArchiveTransitionRuleSchema.infer

export const AnalysisArchiveRulesSchema = type(AnalysisArchiveTransitionRuleSchema)
  .array()
  .describe(
    'Rule set for automatic archiving of system objects and flushing of archived objects (permament delete).',
  )

export type AnalysisArchiveRulesSchema = typeof AnalysisArchiveRulesSchema.infer

export const AnalysisArchiveRulesSummarySchema = type({
  'count?': type('number.integer').describe('The number of rules for this account'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The newest last_updated timestamp from the set of rules'),
}).describe('Summary of the transition rule set')

export type AnalysisArchiveRulesSummarySchema = typeof AnalysisArchiveRulesSummarySchema.infer

export const AnalysisArchiveSourceSchema = type(
  type({
    digest: type('string')
      .and(/^sha256:[a-fA-F0-9]{64}$/)
      .describe(
        'The image digest identify the analysis. Archived analyses are based on digest, tag records are restored as analysis is restored.',
      ),
  }),
)
  .or('null')
  .describe(
    'An image reference in the analysis archive for the purposes of loading analysis from the archive into th working set',
  )

export type AnalysisArchiveSourceSchema = typeof AnalysisArchiveSourceSchema.infer

export const AnalysisArchiveSummarySchema = type({
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the most recent archived image'),
  'total_data_bytes?': type('number.integer').describe(
    'The total sum of all the bytes stored to the backing storage. Accounts for anchore-applied compression, but not compression by the underlying storage system.',
  ),
  'total_image_count?': type('number.integer').describe(
    'The number of unique images (digests) in the archive',
  ),
  'total_tag_count?': type('number.integer').describe(
    'The number of tag records (registry/repo:tag pull strings) in the archive. This may include repeated tags but will always have a unique tag->digest mapping per record.',
  ),
}).describe(
  'A summarization of the analysis archive, including size, counts, etc. This archive stores image analysis only, never the actual image content or layers.',
)

export type AnalysisArchiveSummarySchema = typeof AnalysisArchiveSummarySchema.infer

export const AnalysisArchiveTransitionHistorySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': 'string',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rule_id?': 'string',
  'transition?': "'archive' | 'delete'",
  'transition_task_id?': type('string').describe('The task that created & updated this entry'),
}).describe('A rule for auto-archiving image analysis by time and/or tag-history')

export type AnalysisArchiveTransitionHistorySchema =
  typeof AnalysisArchiveTransitionHistorySchema.infer

export const AnalysisUpdateEvalSchema = type({
  'analysis_status?': 'string',
  'annotations?': type({}),
  'image_digest?': 'string',
}).describe('Evaluation Results for an entity (current or last)')

export type AnalysisUpdateEvalSchema = typeof AnalysisUpdateEvalSchema.infer

export const NotificationBaseSchema = type({
  'created_at?': 'number.integer',
  'dataId?': 'string',
  'last_updated?': 'number.integer',
  'max_tries?': 'number.integer',
  'queueId?': 'string',
  'record_state_key?': 'string',
  'record_state_val?': 'string | null',
  'tries?': 'number.integer',
  'userId?': 'string',
}).describe('base object for Notifications (every notification has this basic structure)')

export type NotificationBaseSchema = typeof NotificationBaseSchema.infer

export const BaseNotificationDataSchema = type({
  'notification_type?': 'string',
  'notification_user?': 'string',
  'notification_user_email?': 'string',
}).describe('Every notification has a payload, which follows this basic structure')

export type BaseNotificationDataSchema = typeof BaseNotificationDataSchema.infer

export const GenericNotificationPayloadSchema = type({
  'notificationId?': 'string',
  'subscription_key?': 'string',
  'subscription_type?': 'string',
  'userId?': 'string',
}).describe('Parent class for Notification Payloads')

export type GenericNotificationPayloadSchema = typeof GenericNotificationPayloadSchema.infer

export const AnalysisUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema).and(
  type({
    'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
    'curr_eval?': AnalysisUpdateEvalSchema,
    'last_eval?': AnalysisUpdateEvalSchema,
  }),
)

export type AnalysisUpdateNotificationPayloadSchema =
  typeof AnalysisUpdateNotificationPayloadSchema.infer

export const AnalysisUpdateNotificationDataSchema = type(BaseNotificationDataSchema).and(
  type({ 'notification_payload?': AnalysisUpdateNotificationPayloadSchema }),
)

export type AnalysisUpdateNotificationDataSchema = typeof AnalysisUpdateNotificationDataSchema.infer

export const AnalysisUpdateNotificationSchema = type(NotificationBaseSchema).and(
  type({ 'data?': AnalysisUpdateNotificationDataSchema }).describe(
    'The Notification Object definition for Tag Update Notifications',
  ),
)

export type AnalysisUpdateNotificationSchema = typeof AnalysisUpdateNotificationSchema.infer

export const AnchoreErrorCodeSchema = type({
  'description?': type('string').describe('Description of the error code'),
  'name?': type('string').describe('Error code name'),
}).describe('A description of an anchore error code (name, description)')

export type AnchoreErrorCodeSchema = typeof AnchoreErrorCodeSchema.infer

export const ImageContentSchema = type({}).describe(
  'A metadata content record for a specific image, containing different content type entries',
)

export type ImageContentSchema = typeof ImageContentSchema.infer

export const ImageDetailSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dockerfile?': 'string | null',
  'fulldigest?': type('string').describe(
    'Full docker-pullable digest string including the registry url and repository necessary get the image',
  ),
  'fulltag?': type('string').describe('Full docker-pullable tag string referencing the image'),
  'imageDigest?': type('string').describe(
    'The parent Anchore Image record to which this detail maps',
  ),
  'imageId?': 'string',
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'registry?': 'string',
  'repo?': 'string',
  'userId?': 'string',
}).describe(
  'A metadata detail record for a specific image. Multiple detail records may map a single catalog image.',
)

export type ImageDetailSchema = typeof ImageDetailSchema.infer

export const AnchoreImageSchema = type({
  'analysis_status?': type(
    "'not_analyzed' | 'analyzing' | 'analyzed' | 'analysis_failed'",
  ).describe('A state value for the current status of the analysis progress of the image'),
  'annotations?': type({}),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': 'string',
  'image_content?': ImageContentSchema,
  'image_detail?': type(ImageDetailSchema)
    .array()
    .describe('Details specific to an image reference and type such as tag and image source'),
  'image_status?': type("'active' | 'inactive' | 'disabled'").describe('State of the image'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'record_version?': type('string').describe(
    'The version of the record, used for internal schema updates and data migrations.',
  ),
  'userId?': 'string',
}).describe(
  'A unique image in the engine. May have multiple tags or references. Unique to an image content across registries or repositories.',
)

export type AnchoreImageSchema = typeof AnchoreImageSchema.infer

export const AnchoreImageListSchema = type(AnchoreImageSchema)
  .array()
  .describe('A list of Anchore Images')

export type AnchoreImageListSchema = typeof AnchoreImageListSchema.infer

export const AnchoreImageTagSummarySchema = type({
  'analysis_status?': 'string',
  'analyzed_at?': 'number.integer',
  'created_at?': 'number.integer',
  'fulltag?': 'string',
  'imageDigest?': 'string',
  'imageId?': 'string',
  'image_status?': 'string',
  'parentDigest?': 'string',
  'tag_detected_at?': 'number.integer',
}).describe('A unique image in the engine.')

export type AnchoreImageTagSummarySchema = typeof AnchoreImageTagSummarySchema.infer

export const AnchoreImageTagSummaryListSchema = type(AnchoreImageTagSummarySchema)
  .array()
  .describe('a list of AnchoreImageTagSummary objects')

export type AnchoreImageTagSummaryListSchema = typeof AnchoreImageTagSummaryListSchema.infer

export const AnnotationsSchema = type({}).describe(
  'Simple key/value pairs where the value may be optional',
)

export type AnnotationsSchema = typeof AnnotationsSchema.infer

export const ApiErrorResponseSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'detail?': type({}).describe(
    'Details structure for additional information about the error if available. Content and structure will be error specific.',
  ),
  'error_type?': 'string',
  'message?': 'string',
}).describe('Generic HTTP API error response')

export type ApiErrorResponseSchema = typeof ApiErrorResponseSchema.infer

export const ArchiveSummarySchema = type({
  'images?': AnalysisArchiveSummarySchema,
  'rules?': AnalysisArchiveRulesSummarySchema,
}).describe(
  "A summarization of the available archives, a place to for long-term storage of audit, analysis, or other data to remove it from the system's working set but keep it available.",
)

export type ArchiveSummarySchema = typeof ArchiveSummarySchema.infer

export const TagEntrySchema = type({
  'detected_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The timestamp at which the Anchore Engine detected this tag was mapped to the image digest. Does not necessarily indicate when the tag was actually pushed to the registry.',
  ),
  'pullstring?': type('string').describe(
    'The pullable string for the tag. E.g. "docker.io/library/node:latest"',
  ),
  'registry?': type('string').describe('The registry hostname:port section of the pull string'),
  'repository?': type('string').describe('The repository section of the pull string'),
  'tag?': type('string').describe('The tag-only section of the pull string'),
}).describe('A docker-pullable tag value as well as deconstructed components')

export type TagEntrySchema = typeof TagEntrySchema.infer

export const ArchivedAnalysisSchema = type({
  'analyzed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'annotations?': type({}).describe('User provided annotations as key-value pairs'),
  'archive_size_bytes?': type('number.integer').describe(
    'The size, in bytes, of the analysis archive file',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'imageDigest?': type('string').describe(
    'The image digest (digest of the manifest describing the image, per docker spec)',
  ),
  'image_detail?': type(TagEntrySchema)
    .array()
    .describe('List of tags associated with the image digest'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'parentDigest?': type('string').describe(
    'The digest of a parent manifest (for manifest-list images)',
  ),
  'status?': type("'archiving' | 'archived' | 'deleting' | 'deleted'").describe(
    'The archival status',
  ),
})

export type ArchivedAnalysisSchema = typeof ArchivedAnalysisSchema.infer

export const ArchivedAnalysesSchema = type(ArchivedAnalysisSchema)
  .array()
  .describe('List of archived analyses')

export type ArchivedAnalysesSchema = typeof ArchivedAnalysesSchema.infer

export const CVSSV2ScoresSchema = type({
  'base_score?': 'number | null',
  'exploitability_score?': 'number | null',
  'impact_score?': 'number | null',
})

export type CVSSV2ScoresSchema = typeof CVSSV2ScoresSchema.infer

export const CVSSV3ScoresSchema = type({
  'base_score?': 'number | null',
  'exploitability_score?': 'number | null',
  'impact_score?': 'number | null',
})

export type CVSSV3ScoresSchema = typeof CVSSV3ScoresSchema.infer

export const ContentFilesResponseSchema = type({
  'content?': type(
    type({
      'filename?': 'string',
      'gid?': 'number.integer',
      'linkdest?': 'string | null',
      'mode?': 'string',
      'sha256?': 'string | null',
      'size?': 'number.integer',
      'type?': 'string',
      'uid?': 'number.integer',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
}).describe('File content listings from images')

export type ContentFilesResponseSchema = typeof ContentFilesResponseSchema.infer

export const ContentJAVAPackageResponseSchema = type({
  'content?': type(
    type({
      'cpes?': type('string[]').describe(
        'A list of Common Platform Enumerations that may uniquely identify the package',
      ),
      'implementation-version?': 'string',
      'location?': 'string',
      'maven-version?': 'string',
      'origin?': 'string',
      'package?': 'string',
      'specification-version?': 'string',
      'type?': 'string',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
}).describe('Java package content listings from images')

export type ContentJAVAPackageResponseSchema = typeof ContentJAVAPackageResponseSchema.infer

export const MalwareScanSchema = type({
  'enabled?': type('boolean').describe('Indicates if the scanner is enabled'),
  'findings?': type(
    type({
      'path?': type('string').describe("A path for a file in the image's rootfs"),
      'signature?': type('string').describe('The malware signature found at the path'),
    }),
  ).array(),
  'metadata?': type({}).describe(
    'Open schema for scanner-specific metadata related to the scan result',
  ),
  'scanner?': type('string').describe('The name of the scanner that produced the finding'),
}).describe('A single scan from a scanner')

export type MalwareScanSchema = typeof MalwareScanSchema.infer

export const ContentMalwareResponseSchema = type({
  'content?': type(MalwareScanSchema)
    .array()
    .describe('List of malware scan results, one per scanner configured to run'),
  'content_type?': 'string',
  'imageDigest?': 'string',
}).describe('Malware listing response')

export type ContentMalwareResponseSchema = typeof ContentMalwareResponseSchema.infer

export const ContentPackageResponseSchema = type({
  'content?': type(
    type({
      'cpes?': type('string[]').describe(
        'A list of Common Platform Enumerations that may uniquely identify the package',
      ),
      'license?': type('string').describe("Deprecated in favor of the 'licenses' field\""),
      'licenses?': 'string[]',
      'location?': 'string',
      'origin?': 'string',
      'package?': 'string',
      'size?': 'string',
      'type?': 'string',
      'version?': 'string',
    }),
  ).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
}).describe('Package content listings from images')

export type ContentPackageResponseSchema = typeof ContentPackageResponseSchema.infer

export const ContentResponseSchema = type({
  'content?': type(type({})).array(),
  'content_type?': 'string',
  'imageDigest?': 'string',
}).describe('Generic wrapper for content listings from images')

export type ContentResponseSchema = typeof ContentResponseSchema.infer

export const CredentialListSchema = type(AccessCredentialSchema).array()

export type CredentialListSchema = typeof CredentialListSchema.infer

export const DeleteImageResponseSchema = type({
  'detail?': 'string',
  digest: 'string',
  status: type("'not_found' | 'deleting' | 'delete_failed'").describe(
    'Current status of the image deletion',
  ),
}).describe('Image deletion response containing status and details')

export type DeleteImageResponseSchema = typeof DeleteImageResponseSchema.infer

export const DeleteImageResponseListSchema = type(DeleteImageResponseSchema)
  .array()
  .describe('A list of delete image responses')

export type DeleteImageResponseListSchema = typeof DeleteImageResponseListSchema.infer

export const EventDescriptionSchema = type({
  'message?': type('string').describe('The message associated with the event type'),
  'name?': type('string').describe(
    'The event type. The last component of the fully-qualified event_type (category.subcategory.event)',
  ),
  'resource_type?': type('string').describe('The type of resource this event is generated from'),
  'type?': type('string').describe(
    'The fully qualified event type as would be seen in the event payload',
  ),
}).describe('A description of an event type')

export type EventDescriptionSchema = typeof EventDescriptionSchema.infer

export const EventSubcategorySchema = type({
  'description?': 'string',
  'events?': type(EventDescriptionSchema).array(),
  'name?': 'string',
}).describe('A collection of events related to each other')

export type EventSubcategorySchema = typeof EventSubcategorySchema.infer

export const EventCategorySchema = type({
  'category?': 'string',
  'description?': 'string',
  'subcategories?': type(EventSubcategorySchema).array(),
}).describe('A collection of event subcategories')

export type EventCategorySchema = typeof EventCategorySchema.infer

export const EventResponseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'event?': type({
    'category?': 'string',
    'details?': type({}),
    'level?': 'string',
    'message?': 'string',
    'resource?': type({ 'id?': 'string', 'type?': 'string', 'user_id?': 'string' }),
    'source?': type({
      'base_url?': 'string',
      'hostid?': 'string',
      'request_id?': 'string',
      'servicename?': 'string',
    }),
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'type?': 'string',
  }),
  'generated_uuid?': 'string',
}).describe(
  'A record of occurance of an asynchronous event triggered either by system or by user activity',
)

export type EventResponseSchema = typeof EventResponseSchema.infer

export const EventTypesListSchema = type(EventCategorySchema)
  .array()
  .describe('Array of EventCategory objects')

export type EventTypesListSchema = typeof EventTypesListSchema.infer

export const EventsListSchema = type({
  'item_count?': type('number.integer').describe('Number of events in this page'),
  'next_page?': type('boolean').describe(
    'Boolean flag, True indicates there are more events and False otherwise',
  ),
  'page?': type('number.integer').describe('Page number of this result set'),
  'results?': type(EventResponseSchema).array().describe('List of events'),
}).describe('Response envelope for paginated listing of events')

export type EventsListSchema = typeof EventsListSchema.infer

export const FeedGroupMetadataSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': 'string',
  'record_count?': 'number.integer',
})

export type FeedGroupMetadataSchema = typeof FeedGroupMetadataSchema.infer

export const FeedMetadataSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the metadata record was created in engine (first seen on source)'),
  'groups?': type(FeedGroupMetadataSchema).array(),
  'last_full_sync?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'name?': type('string').describe('name of the feed'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date the metadata was last updated'),
}).describe('Metadata on a single feed based on what the engine finds from querying the endpoints')

export type FeedMetadataSchema = typeof FeedMetadataSchema.infer

export const GroupSyncResultSchema = type({
  'group?': type('string').describe('The name of the group'),
  'status?': "'success' | 'failure'",
  'total_time_seconds?': type('number').describe('The duration of the group sync in seconds'),
  'updated_image_count?': type('number.integer').describe(
    "The number of images updated by the this group sync, across all accounts. This is typically only non-zero for vulnerability feeds which update images' vulnerability results during the sync.",
  ),
  'updated_record_count?': type('number.integer').describe(
    'The number of feed data records synced down as either updates or new records',
  ),
})

export type GroupSyncResultSchema = typeof GroupSyncResultSchema.infer

export const FeedSyncResultSchema = type({
  'feed?': type('string').describe('The name of the feed synced'),
  'groups?': type(GroupSyncResultSchema).array().describe('Array of group sync results'),
  'status?': type("'success' | 'failure'").describe('The result of the sync operations, either co'),
  'total_time_seconds?': type('number').describe(
    'The duratin, in seconds, of the sync of the feed, the sum of all the group syncs',
  ),
}).describe('The result of a sync of a single feed')

export type FeedSyncResultSchema = typeof FeedSyncResultSchema.infer

export const FeedSyncResultsSchema = type(FeedSyncResultSchema)
  .array()
  .describe(
    'An array of feed sync summaries representing the result of an explicit feed sync operation',
  )

export type FeedSyncResultsSchema = typeof FeedSyncResultsSchema.infer

export const RegexContentMatchSchema = type({
  'lines?': type('number.integer[]').describe(
    'A list of line numbers in the file that matched the regex',
  ),
  'name?': type('string').describe('The name associated with the regular expression'),
  'regex?': type('string').describe('The regular expression used for the match'),
}).describe('Match of a named regex on a file')

export type RegexContentMatchSchema = typeof RegexContentMatchSchema.infer

export const FileContentSearchResultSchema = type({
  'matches?': type(RegexContentMatchSchema).array(),
  'path?': 'string',
}).describe('The retrieved file entry including content (b64 encoded)')

export type FileContentSearchResultSchema = typeof FileContentSearchResultSchema.infer

export const FileContentSearchListSchema = type(FileContentSearchResultSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')

export type FileContentSearchListSchema = typeof FileContentSearchListSchema.infer

export const TriggerParamSpecSchema = type({
  'description?': 'string',
  'example?': type('string | null').describe(
    'An example value for the parameter (encoded as a string if the parameter is an object or list type)',
  ),
  'name?': type('string').describe('Parameter name as it appears in policy document'),
  'required?': type('boolean').describe('Is this a required parameter or optional'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe('State of the trigger parameter'),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
  'validator?': type({}).describe(
    'If present, a definition for validation of input. Typically a jsonschema object that can be used to validate an input against.',
  ),
})

export type TriggerParamSpecSchema = typeof TriggerParamSpecSchema.infer

export const TriggerSpecSchema = type({
  'description?': type('string').describe(
    'Trigger description for what it tests and when it will fire during evaluation',
  ),
  'name?': type('string').describe('Name of the trigger as it would appear in a policy document'),
  'parameters?': type(TriggerParamSpecSchema)
    .array()
    .describe('The list of parameters that are valid for this trigger'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe('State of the trigger'),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
}).describe('Definition of a trigger and its parameters')

export type TriggerSpecSchema = typeof TriggerSpecSchema.infer

export const GateSpecSchema = type({
  'description?': type('string').describe('Description of the gate'),
  'name?': type('string').describe('Gate name, as it would appear in a policy document'),
  'state?': type("'active' | 'deprecated' | 'eol'").describe(
    "State of the gate and transitively all triggers it contains if not 'active'",
  ),
  'superceded_by?': type('string | null').describe(
    'The name of another trigger that supercedes this on functionally if this is deprecated',
  ),
  'triggers?': type(TriggerSpecSchema)
    .array()
    .describe('List of the triggers that can fire for this Gate'),
}).describe(
  'A description of the set of gates available in this engine and the triggers and parameters supported',
)

export type GateSpecSchema = typeof GateSpecSchema.infer

export const ImageAnalysisReferencesSchema = type(type('string').describe('Image digest'))
  .array()
  .describe('List of image digests to archive')

export type ImageAnalysisReferencesSchema = typeof ImageAnalysisReferencesSchema.infer

export const ImageAnalysisReportSchema = type({}).describe('Analysis report json to be imported')

export type ImageAnalysisReportSchema = typeof ImageAnalysisReportSchema.infer

export const RegistryDigestSourceSchema = type(
  type({
    'creation_timestamp_override?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Optional override of the image creation time to support proper tag history construction in cases of out-of-order analysis compared to registry history for the tag',
    ),
    'dockerfile?': type('string')
      .and(/^[a-zA-Z0-9+\/=]+$/)
      .describe('Base64 encoded content of the dockerfile used to build the image, if available.'),
    pullstring: type('string').describe(
      'A digest-based pullstring (e.g. docker.io/nginx@sha256:123abc)',
    ),
    tag: type('string').describe(
      'A valid docker tag reference (e.g. docker.io/nginx:latest) that will be associated with the image but not used to pull the image.',
    ),
  }),
)
  .or('null')
  .describe(
    'An image reference using a digest in a registry, includes some extra tag and timestamp info in addition to the pull string to allow proper tag history reconstruction.',
  )

export type RegistryDigestSourceSchema = typeof RegistryDigestSourceSchema.infer

export const ImportContentDigestsSchema = type({
  'dockerfile?': type('string').describe('Digest for reference content for dockerfile'),
  image_config: type('string').describe('Digest for reference content for image config'),
  manifest: type('string').describe('Digest to reference content for the image manifest'),
  packages: type('string').describe('Digest to use for the packages content'),
  'parent_manifest?': type('string').describe('Digest for reference content for parent manifest'),
}).describe('Digest of content to use in the final import')

export type ImportContentDigestsSchema = typeof ImportContentDigestsSchema.infer

export const ImageImportManifestSchema = type(
  type({
    contents: ImportContentDigestsSchema,
    digest: 'string',
    'local_image_id?': type('string').describe('An "imageId" as used by Docker if available'),
    operation_uuid: 'string',
    'parent_digest?': type('string').describe(
      "The digest of the images's manifest-list parent if it was accessed from a multi-arch tag where the tag pointed to a manifest-list. This allows preservation of that relationship in the data",
    ),
    tags: type(type('string').describe('Full docker reference tags')).array(),
  }),
).or('null')

export type ImageImportManifestSchema = typeof ImageImportManifestSchema.infer

export const RegistryTagSourceSchema = type(
  type({
    'dockerfile?': type('string')
      .and(/^[a-zA-Z0-9+\/=]+$/)
      .describe('Base64 encoded content of the dockerfile used to build the image, if available.'),
    pullstring: type('string').describe(
      'A docker pull string (e.g. docker.io/nginx:latest, or docker.io/nginx@sha256:abd) to retrieve the image',
    ),
  }),
)
  .or('null')
  .describe('An image reference using a tag in a registry, this is the most common source type.')

export type RegistryTagSourceSchema = typeof RegistryTagSourceSchema.infer

export const ImageSourceSchema = type({
  'archive?': AnalysisArchiveSourceSchema,
  'digest?': RegistryDigestSourceSchema,
  'import?': ImageImportManifestSchema,
  'tag?': RegistryTagSourceSchema,
}).describe('A set of analysis source types. Only one may be set in any given request.')

export type ImageSourceSchema = typeof ImageSourceSchema.infer

export const ImageAnalysisRequestSchema = type({
  'annotations?': type({}).describe(
    'Annotations to be associated with the added image in key/value form',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Optional override of the image creation time, only honored when both tag and digest are also supplied  e.g. 2018-10-17T18:14:00Z. Deprecated in favor of the 'source' field",
  ),
  'digest?': type('string').describe(
    "A digest string for an image, maybe a pull string or just a digest. e.g. nginx@sha256:123 or sha256:abc123. If a pull string, it must have same regisry/repo as the tag field. Deprecated in favor of the 'source' field",
  ),
  'dockerfile?': type('string')
    .and(/^[a-zA-Z0-9+\/=]+$/)
    .describe(
      "Base64 encoded content of the dockerfile for the image, if available. Deprecated in favor of the 'source' field.",
    ),
  'image_type?': type('string').describe(
    'Optional. The type of image this is adding, defaults to "docker". This can be ommitted until multiple image types are supported.',
  ),
  'source?': ImageSourceSchema,
  'tag?': type('string').describe(
    "Full pullable tag reference for image. e.g. docker.io/nginx:latest. Deprecated in favor of the 'source' field",
  ),
}).describe(
  'A request to add an image to be watched and analyzed by the engine. Optionally include the dockerfile content. Either source, digest or tag must be present.',
)

export type ImageAnalysisRequestSchema = typeof ImageAnalysisRequestSchema.infer

export const ImageContentDeleteResponseSchema = type({})

export type ImageContentDeleteResponseSchema = typeof ImageContentDeleteResponseSchema.infer

export const ImageFilterSchema = type({ 'digest?': 'string', 'tag?': 'string' }).describe(
  'Filter for an image list by id, tag, or digest, but not both',
)

export type ImageFilterSchema = typeof ImageFilterSchema.infer

export const ImageImportContentResponseSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'digest?': 'string',
})

export type ImageImportContentResponseSchema = typeof ImageImportContentResponseSchema.infer

export const ImageImportOperationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'status?': "'pending' | 'queued' | 'processing' | 'complete' | 'failed' | 'expired'",
  'uuid?': 'string',
}).describe(
  'An import record, creating a unique identifier for referencing the operation as well as its state',
)

export type ImageImportOperationSchema = typeof ImageImportOperationSchema.infer

export const ImageImportsSchema = type(ImageImportOperationSchema).array()

export type ImageImportsSchema = typeof ImageImportsSchema.infer

export const ImportPackageRelationshipSchema = type({
  child: 'string',
  'metadata?': 'unknown',
  parent: 'string',
  type: 'string',
  '+': 'delete',
})

export type ImportPackageRelationshipSchema = typeof ImportPackageRelationshipSchema.infer

export const ImportPackageLocationSchema = type({
  'layerID?': 'string',
  path: 'string',
  '+': 'delete',
})

export type ImportPackageLocationSchema = typeof ImportPackageLocationSchema.infer

export const ImportPackageSchema = type({
  cpes: 'string[]',
  'foundBy?': 'string',
  'id?': 'string',
  language: 'string',
  licenses: 'string[]',
  locations: type(ImportPackageLocationSchema).array(),
  'metadata?': type({}),
  metadataType: 'string',
  name: 'string',
  'purl?': 'string',
  type: 'string',
  version: 'string',
  '+': 'delete',
})

export type ImportPackageSchema = typeof ImportPackageSchema.infer

export const ImportDescriptorSchema = type({ name: 'string', version: 'string', '+': 'delete' })

export type ImportDescriptorSchema = typeof ImportDescriptorSchema.infer

export const ImportDistributionSchema = type({
  idLike: 'string',
  name: 'string',
  version: 'string',
  '+': 'delete',
})

export type ImportDistributionSchema = typeof ImportDistributionSchema.infer

export const ImportSchemaSchema = type({ url: 'string', version: 'string', '+': 'delete' })

export type ImportSchemaSchema = typeof ImportSchemaSchema.infer

export const ImportSourceSchema = type({ target: 'unknown', type: 'string', '+': 'delete' })

export type ImportSourceSchema = typeof ImportSourceSchema.infer

export const ImagePackageManifestSchema = type({
  'artifactRelationships?': type(ImportPackageRelationshipSchema).array(),
  artifacts: type(ImportPackageSchema).array(),
  'descriptor?': ImportDescriptorSchema,
  distro: ImportDistributionSchema,
  'schema?': ImportSchemaSchema,
  source: ImportSourceSchema,
  '+': 'delete',
})

export type ImagePackageManifestSchema = typeof ImagePackageManifestSchema.infer

export const ImageRefSchema = type({ type: "'tag' | 'digest' | 'id'", value: 'string' }).describe(
  'A reference to an image',
)

export type ImageRefSchema = typeof ImageRefSchema.infer

export const ImageReferenceSchema = type({
  'analyzed_at?': type('string').describe(
    "Timestamp, in rfc3339 format, indicating when the image state became 'analyzed' in Anchore Engine.",
  ),
  'digest?': type('string').describe('The image digest'),
  'id?': type('string').describe('The image id if available'),
  'tag_history?': type(TagEntrySchema).array(),
}).describe(
  'A summary of an image identity, including digest, id (if available), and any tags known to have ever been mapped to the digest',
)

export type ImageReferenceSchema = typeof ImageReferenceSchema.infer

export const ImageSelectionRuleSchema = type({
  'id?': 'string',
  image: ImageRefSchema,
  name: 'string',
  registry: 'string',
  repository: 'string',
})

export type ImageSelectionRuleSchema = typeof ImageSelectionRuleSchema.infer

export const PackageReferenceSchema = type({
  'name?': type('string').describe('Package name'),
  'type?': type('string').describe(
    'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
  ),
  'version?': type('string | null').describe(
    'A version for the package. If null, then references all versions',
  ),
  'will_not_fix?': type('boolean').describe(
    'Whether a vendor will or will not fix a vulnerabitlity',
  ),
}).describe('A record of a software item which is vulnerable or carries a fix for a vulnerability')

export type PackageReferenceSchema = typeof PackageReferenceSchema.infer

export const ImageWithPackagesSchema = type({
  'image?': ImageReferenceSchema,
  'packages?': type(PackageReferenceSchema).array(),
}).describe('An image record that contains packages')

export type ImageWithPackagesSchema = typeof ImageWithPackagesSchema.infer

export const ImportContentDigestListSchema = type(
  type('string').describe('String digest of an uploaded content'),
).array()

export type ImportContentDigestListSchema = typeof ImportContentDigestListSchema.infer

export const LocalAnalysisSourceSchema = type({ 'digest?': 'string' })

export type LocalAnalysisSourceSchema = typeof LocalAnalysisSourceSchema.infer

export const MappingRuleSchema = type({
  'id?': 'string',
  image: ImageRefSchema,
  name: 'string',
  'policy_id?': type('string').describe(
    'Optional single policy to evalute, if set will override any value in policy_ids, for backwards compatibility. Generally, policy_ids should be used even with a array of length 1.',
  ),
  'policy_ids?': type(type('string').describe('PolicyId to evaluate'))
    .array()
    .describe('List of policyIds to evaluate in order, to completion'),
  registry: 'string',
  repository: 'string',
  'whitelist_ids?': 'string[]',
})

export type MappingRuleSchema = typeof MappingRuleSchema.infer

export const MetadataResponseSchema = type({
  'imageDigest?': 'string',
  'metadata?': 'unknown',
  'metadata_type?': 'string',
}).describe('Generic wrapper for metadata listings from images')

export type MetadataResponseSchema = typeof MetadataResponseSchema.infer

export const NativeSbomSchema = type({})

export type NativeSbomSchema = typeof NativeSbomSchema.infer

export const NvdDataObjectSchema = type({
  'cvss_v2?': CVSSV2ScoresSchema,
  'cvss_v3?': CVSSV3ScoresSchema,
  'id?': type('string').describe('NVD Vulnerability ID'),
})

export type NvdDataObjectSchema = typeof NvdDataObjectSchema.infer

export const NvdDataListSchema = type(NvdDataObjectSchema)
  .array()
  .describe('List of Nvd Data objects')

export type NvdDataListSchema = typeof NvdDataListSchema.infer

export const PaginationPropertiesSchema = type({
  'next_page?': type('string').describe(
    'True if additional pages exist (page + 1) or False if this is the last page',
  ),
  'page?': type('string').describe(
    'The page number returned (should match the requested page query string param)',
  ),
  'returned_count?': type('number.integer').describe('The number of items sent in this response'),
}).describe(
  'Properties for common pagination handling to be included in any wrapping object that needs pagination elements',
)

export type PaginationPropertiesSchema = typeof PaginationPropertiesSchema.infer

export const PaginatedImageListSchema = type(PaginationPropertiesSchema)
  .and(type({ 'images?': type(ImageWithPackagesSchema).array() }))
  .describe('Pagination wrapped list of images that match some filter')

export type PaginatedImageListSchema = typeof PaginatedImageListSchema.infer

export const VulnerabilityReferenceSchema = type({
  'source?': type('string').describe('The reference source'),
  'tags?': 'string[]',
  'url?': type('string').describe('The reference url'),
}).describe('An external link/reference')

export type VulnerabilityReferenceSchema = typeof VulnerabilityReferenceSchema.infer

export const VendorDataObjectSchema = type({
  'cvss_v2?': CVSSV2ScoresSchema,
  'cvss_v3?': CVSSV3ScoresSchema,
  'id?': type('string').describe('Vendor Vulnerability ID'),
})

export type VendorDataObjectSchema = typeof VendorDataObjectSchema.infer

export const VendorDataListSchema = type(VendorDataObjectSchema)
  .array()
  .describe('List of Vendor Data objects')

export type VendorDataListSchema = typeof VendorDataListSchema.infer

export const StandaloneVulnerabilitySchema = type({
  'affected_packages?': type(PackageReferenceSchema)
    .array()
    .describe(
      'The array of packages (typically packages) that are vulnerable-to or provide fixes-for this vulnerability',
    ),
  'description?': type('string').describe('Description of the vulnerability if available'),
  'id?': type('string').describe(
    'Vulnerability identifier. May be CVE-X, RHSA-X, etc. Not necessarily unique across namespaces',
  ),
  'link?': type('string').describe(
    'URL for the upstream CVE record in the reporting source (e.g. ubuntu security tracker)',
  ),
  'namespace?': type('string').describe(
    'The namespace for the vulnerability record to avoid conflicts for the same id in different distros or sources (e.g. deb vs ubuntu for same CVE)',
  ),
  'nvd_data?': NvdDataListSchema,
  'references?': type(VulnerabilityReferenceSchema)
    .array()
    .describe('List of references including'),
  'severity?': type("'Unknown' | 'Negligible' | 'Low' | 'Medium' | 'High' | 'Critical'").describe(
    'Severity label specific to the namepsace',
  ),
  'vendor_data?': VendorDataListSchema,
}).describe(
  'A single vulnerability record in a single namespace, the unique key is the combination of the id and namespace',
)

export type StandaloneVulnerabilitySchema = typeof StandaloneVulnerabilitySchema.infer

export const PaginatedVulnerabilityListSchema = type(PaginationPropertiesSchema)
  .and(
    type({
      'vulnerabilities?': type(StandaloneVulnerabilitySchema)
        .array()
        .describe('The listing of matching vulnerabilities for the query subject to pagination'),
    }),
  )
  .describe('A paginated listing of vulnerability records sorted by ID in descending order')

export type PaginatedVulnerabilityListSchema = typeof PaginatedVulnerabilityListSchema.infer

export const VulnerablePackageReferenceSchema = type({
  'name?': type('string').describe('Package name'),
  'namespace?': type('string').describe('Vulnerability namespace of affected package'),
  'severity?': type('string').describe('Severity of vulnerability affecting package'),
  'type?': type('string').describe(
    'Package type (e.g. package, rpm, deb, apk, jar, npm, gem, ...)',
  ),
  'version?': type('string | null').describe(
    'A version for the package. If null, then references all versions',
  ),
}).describe('A record of a software item which is vulnerable or carries a fix for a vulnerability')

export type VulnerablePackageReferenceSchema = typeof VulnerablePackageReferenceSchema.infer

export const VulnerableImageSchema = type({
  'affected_packages?': type(VulnerablePackageReferenceSchema).array(),
  'image?': ImageReferenceSchema,
}).describe(
  'A record of an image vulnerable to some known vulnerability. Includes vulnerable package information',
)

export type VulnerableImageSchema = typeof VulnerableImageSchema.infer

export const PaginatedVulnerableImageListSchema = type(PaginationPropertiesSchema)
  .and(type({ 'images?': type(VulnerableImageSchema).array() }))
  .describe('Pagination wrapped list of images with vulnerabilties that match some filter')

export type PaginatedVulnerableImageListSchema = typeof PaginatedVulnerableImageListSchema.infer

export const PolicyRuleSchema = type({
  action: "'GO' | 'STOP' | 'WARN'",
  gate: 'string',
  'id?': 'string',
  'params?': type(type({ name: 'string', value: 'string' })).array(),
  trigger: 'string',
}).describe('A rule that defines and decision value if the match is found true for a given image.')

export type PolicyRuleSchema = typeof PolicyRuleSchema.infer

export const PolicySchema = type({
  'comment?': 'string',
  id: 'string',
  'name?': 'string',
  'rules?': type(PolicyRuleSchema).array(),
  version: 'string',
})

export type PolicySchema = typeof PolicySchema.infer

export const WhitelistItemSchema = type({
  'expires_on?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).and(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:\:\d+)?[A-Z]?$/),
  gate: 'string',
  'id?': 'string',
  trigger_id: 'string',
}).describe(
  'Identifies a specific gate and trigger match from a policy against an image and indicates it should be ignored in final policy decisions',
)

export type WhitelistItemSchema = typeof WhitelistItemSchema.infer

export const WhitelistSchema = type({
  'comment?': 'string',
  id: 'string',
  'items?': type(WhitelistItemSchema).array(),
  'name?': 'string',
  version: 'string',
}).describe('A collection of whitelist items to match a policy evaluation against.')

export type WhitelistSchema = typeof WhitelistSchema.infer

export const PolicyBundleSchema = type({
  'blacklisted_images?': type(ImageSelectionRuleSchema)
    .array()
    .describe(
      'List of mapping rules that define which images should always result in a STOP/FAIL policy result regardless of policy content or presence in whitelisted_images',
    ),
  'comment?': type('string').describe('Description of the bundle, human readable'),
  id: type('string').describe('Id of the bundle'),
  mappings: type(MappingRuleSchema)
    .array()
    .describe(
      'Mapping rules for defining which policy and whitelist(s) to apply to an image based on a match of the image tag or id. Evaluated in order.',
    ),
  'name?': type('string').describe('Human readable name for the bundle'),
  policies: type(PolicySchema)
    .array()
    .describe(
      'Policies which define the go/stop/warn status of an image using rule matches on image properties',
    ),
  version: type('string').describe('Version id for this bundle format'),
  'whitelisted_images?': type(ImageSelectionRuleSchema)
    .array()
    .describe(
      'List of mapping rules that define which images should always be passed (unless also on the blacklist), regardless of policy result.',
    ),
  'whitelists?': type(WhitelistSchema)
    .array()
    .describe(
      'Whitelists which define which policy matches to disregard explicitly in the final policy decision',
    ),
}).describe(
  'A bundle containing a set of policies, whitelists, and rules for mapping them to specific images',
)

export type PolicyBundleSchema = typeof PolicyBundleSchema.infer

export const PolicyBundleRecordSchema = type({
  'active?': type('boolean').describe(
    'True if the bundle is currently defined to be used automatically',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'policyId?': type('string').describe("The bundle's identifier"),
  'policy_source?': type('string').describe(
    'Source location of where the policy bundle originated',
  ),
  'policybundle?': PolicyBundleSchema,
  'userId?': type('string').describe('UserId of the user that owns the bundle'),
}).describe('A policy bundle plus some metadata')

export type PolicyBundleRecordSchema = typeof PolicyBundleRecordSchema.infer

export const PolicyBundleListSchema = type(PolicyBundleRecordSchema)
  .array()
  .describe('List of PolicyBundleRecord objects')

export type PolicyBundleListSchema = typeof PolicyBundleListSchema.infer

export const PolicyEvalNotificationPayloadSchema = type(GenericNotificationPayloadSchema).and(
  type({
    'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
    'curr_eval?': type({}).describe('The Current Policy Evaluation result'),
    'last_eval?': type({}).describe('The Previous Policy Evaluation result'),
  }),
)

export type PolicyEvalNotificationPayloadSchema = typeof PolicyEvalNotificationPayloadSchema.infer

export const PolicyEvalNotificationDataSchema = type(BaseNotificationDataSchema).and(
  type({ 'notification_payload?': PolicyEvalNotificationPayloadSchema }),
)

export type PolicyEvalNotificationDataSchema = typeof PolicyEvalNotificationDataSchema.infer

export const PolicyEvalNotificationSchema = type(NotificationBaseSchema).and(
  type({ 'data?': PolicyEvalNotificationDataSchema }).describe(
    'The Notification Object definition for Policy Eval Notifications',
  ),
)

export type PolicyEvalNotificationSchema = typeof PolicyEvalNotificationSchema.infer

export const PolicyEvaluationSchema = type({}).describe('Evaluation response object')

export type PolicyEvaluationSchema = typeof PolicyEvaluationSchema.infer

export const PolicyEvaluationListSchema = type(PolicyEvaluationSchema)
  .array()
  .describe('Evaluation response object')

export type PolicyEvaluationListSchema = typeof PolicyEvaluationListSchema.infer

export const RegistryConfigurationSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_upated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'registry?': type('string').describe(
    'hostname:port string for accessing the registry, as would be used in a docker pull operation',
  ),
  'registry_name?': type('string').describe('human readable name associated with registry record'),
  'registry_type?': type('string').describe('Type of registry'),
  'registry_user?': type('string').describe(
    'Username portion of credential to use for this registry',
  ),
  'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
  'userId?': type('string').describe('Engine user that owns this registry entry'),
}).describe(
  'A registry entry describing the endpoint and credentials for a registry to pull images from',
)

export type RegistryConfigurationSchema = typeof RegistryConfigurationSchema.infer

export const RegistryConfigurationListSchema = type(RegistryConfigurationSchema)
  .array()
  .describe('List of registry configurations')

export type RegistryConfigurationListSchema = typeof RegistryConfigurationListSchema.infer

export const RegistryConfigurationRequestSchema = type({
  'registry?': type('string').describe(
    'hostname:port string for accessing the registry, as would be used in a docker pull operation. May include some or all of a repository and wildcards (e.g. docker.io/library/* or gcr.io/myproject/myrepository)',
  ),
  'registry_name?': type('string').describe('human readable name associated with registry record'),
  'registry_pass?': type('string').describe(
    'Password portion of credential to use for this registry',
  ),
  'registry_type?': type('string').describe('Type of registry'),
  'registry_user?': type('string').describe(
    'Username portion of credential to use for this registry',
  ),
  'registry_verify?': type('boolean').describe('Use TLS/SSL verification for the registry URL'),
}).describe('A registry record describing the endpoint and credentials for a registry')

export type RegistryConfigurationRequestSchema = typeof RegistryConfigurationRequestSchema.infer

export const RepositoryTagListSchema = type('string[]').describe(
  'List of discovered tags in a repository',
)

export type RepositoryTagListSchema = typeof RepositoryTagListSchema.infer

export const RetrievedFileSchema = type({ 'b64_content?': 'string', 'path?': 'string' }).describe(
  'The retrieved file entry including content (b64 encoded)',
)

export type RetrievedFileSchema = typeof RetrievedFileSchema.infer

export const RetrievedFileListSchema = type(RetrievedFileSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')

export type RetrievedFileListSchema = typeof RetrievedFileListSchema.infer

export const SecretSearchResultSchema = type({
  'matches?': type(RegexContentMatchSchema).array(),
  'path?': 'string',
}).describe('The retrieved file entry including content (b64 encoded)')

export type SecretSearchResultSchema = typeof SecretSearchResultSchema.infer

export const SecretSearchListSchema = type(SecretSearchResultSchema)
  .array()
  .describe('Simple array of RetrievedFileMetadata objects')

export type SecretSearchListSchema = typeof SecretSearchListSchema.infer

export const StatusResponseSchema = type({
  'available?': 'boolean',
  'busy?': 'boolean',
  'db_version?': 'string',
  'detail?': type({}),
  'message?': 'string',
  'up?': 'boolean',
  'version?': 'string',
}).describe('System status response')

export type StatusResponseSchema = typeof StatusResponseSchema.infer

export const ServiceSchema = type({
  'base_url?': type('string').describe('The url to reach the service, including port as needed'),
  'hostid?': type('string').describe('The unique id of the host on which the service is executing'),
  'service_detail?': StatusResponseSchema,
  'servicename?': type('string').describe('Registered service name'),
  'status?': 'boolean',
  'status_message?': type('string').describe(
    "A state indicating the condition of the service. Normal operation is 'registered'",
  ),
  'version?': type('string').describe(
    'The version of the service as reported by the service implementation on registration',
  ),
}).describe('A service status record')

export type ServiceSchema = typeof ServiceSchema.infer

export const ServiceListSchema = type(ServiceSchema).array().describe('A list of service objects')

export type ServiceListSchema = typeof ServiceListSchema.infer

export const ServiceVersionSchema = type({
  'api?': type({ 'version?': type('string').describe('Semantic version of the api') }).describe(
    'Api Version string',
  ),
  'db?': type({ 'schema_version?': type('string').describe('Semantic version of the db schema') }),
  'service?': type({
    'version?': type('string').describe('Semantic Version string of the service implementation'),
  }),
}).describe('Version information for a service')

export type ServiceVersionSchema = typeof ServiceVersionSchema.infer

export const SubscriptionSchema = type({
  'active?': type('boolean').describe('Is the subscription currently active'),
  'subscription_id?': type('string').describe('the unique id for this subscription record'),
  'subscription_key?': type('string').describe(
    'The key value that the subscription references. E.g. a tag value or a repo name.',
  ),
  'subscription_type?': type('string').describe('The type of the subscription'),
  'subscription_value?': type('string | null').describe('The value of the subscription target'),
  'userId?': type('string').describe('The userId of the subscribed user'),
}).describe('Subscription entry')

export type SubscriptionSchema = typeof SubscriptionSchema.infer

export const SubscriptionListSchema = type(SubscriptionSchema)
  .array()
  .describe('List of subscriptions')

export type SubscriptionListSchema = typeof SubscriptionListSchema.infer

export const SubscriptionRequestSchema = type({
  'subscription_key?': 'string',
  'subscription_type?': 'string',
  'subscription_value?': 'string | null',
}).describe('A subscription entry to add to the system')

export type SubscriptionRequestSchema = typeof SubscriptionRequestSchema.infer

export const SubscriptionUpdateSchema = type({
  'active?': type('boolean').describe('Toggle the subscription processing on or off'),
  'subscription_value?': type('string | null').describe(
    'The new subscription value, e.g. the new tag to be subscribed to',
  ),
}).describe('A modification to a subscription entry to change its status or value')

export type SubscriptionUpdateSchema = typeof SubscriptionUpdateSchema.infer

export const SystemStatusResponseSchema = type({ 'service_states?': ServiceListSchema }).describe(
  'System status response',
)

export type SystemStatusResponseSchema = typeof SystemStatusResponseSchema.infer

export const TagUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema).and(
  type({
    'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
    'curr_eval?': type('unknown[]').describe('A list containing the current image digest'),
    'last_eval?': type('unknown[]').describe('A list containing the previous image digests'),
  }),
)

export type TagUpdateNotificationPayloadSchema = typeof TagUpdateNotificationPayloadSchema.infer

export const TagUpdateNotificationDataSchema = type(BaseNotificationDataSchema).and(
  type({ 'notification_payload?': TagUpdateNotificationPayloadSchema }),
)

export type TagUpdateNotificationDataSchema = typeof TagUpdateNotificationDataSchema.infer

export const TagUpdateNotificationSchema = type(NotificationBaseSchema).and(
  type({ 'data?': TagUpdateNotificationDataSchema }).describe(
    'The Notification Object definition for Tag Update Notifications',
  ),
)

export type TagUpdateNotificationSchema = typeof TagUpdateNotificationSchema.infer

export const TokenResponseSchema = type({ token: type('string').describe('The token content') })

export type TokenResponseSchema = typeof TokenResponseSchema.infer

export const UserSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestampt the user record was created'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp of the last update to this record'),
  'source?': type('string').describe(
    'If the user is external, this is the source that the user was initialized from. All other user types have this set to null',
  ),
  'type?': type("'native' | 'internal' | 'external'").describe("The user's type"),
  username: type('string').describe('The username to authenticate with'),
}).describe(
  'A username for authenticating with one or more types of credentials. User type defines the expected credentials allowed for the user. Native users have passwords, External users have no credential internally. Internal users are service/system users for inter-service communication.',
)

export type UserSchema = typeof UserSchema.infer

export const UserCreationRequestSchema = type({
  password: type('string')
    .and(/.{6,128}$/)
    .describe('The initial password for the user, must be at least 6 characters, up to 128'),
  username: type('string')
    .and(/^[a-zA-Z0-9][a-zA-Z0-9@.!#$+-=^_`~;]{1,126}[a-zA-Z0-9]$/)
    .describe('The username to create'),
}).describe(
  'A payload for creating a new user, includes the username and password in a single request',
)

export type UserCreationRequestSchema = typeof UserCreationRequestSchema.infer

export const UserListSchema = type(UserSchema).array()

export type UserListSchema = typeof UserListSchema.infer

export const VulnDiffResultSchema = type({
  'added?': 'unknown[]',
  'removed?': 'unknown[]',
  'updated?': 'unknown[]',
}).describe('The results of the comparing two vulnerability records during an update')

export type VulnDiffResultSchema = typeof VulnDiffResultSchema.infer

export const VulnUpdateNotificationPayloadSchema = type(GenericNotificationPayloadSchema).and(
  type({
    'annotations?': type(type({})).or('null').describe('List of Corresponding Image Annotations'),
    'diff_vulnerability_result?': VulnDiffResultSchema,
    'imageDigest?': 'string',
  }),
)

export type VulnUpdateNotificationPayloadSchema = typeof VulnUpdateNotificationPayloadSchema.infer

export const VulnUpdateNotificationDataSchema = type(BaseNotificationDataSchema).and(
  type({ 'notification_payload?': VulnUpdateNotificationPayloadSchema }),
)

export type VulnUpdateNotificationDataSchema = typeof VulnUpdateNotificationDataSchema.infer

export const VulnUpdateNotificationSchema = type(NotificationBaseSchema).and(
  type({ 'data?': VulnUpdateNotificationDataSchema }).describe(
    'The Notification Object definition for Tag Update Notifications',
  ),
)

export type VulnUpdateNotificationSchema = typeof VulnUpdateNotificationSchema.infer

export const VulnerabilitySchema = type({
  'feed?': type('string').describe('The name of the feed where vulnerability match was made'),
  'feed_group?': type('string').describe(
    'The name of the feed group where vulnerability match was made',
  ),
  'fix?': type('string').describe('The package containing a fix, if available'),
  'nvd_data?': NvdDataListSchema,
  'package?': type('string').describe(
    'The package name and version that are vulnerable in the image',
  ),
  'package_cpe?': type('string').describe(
    'The CPE string (if applicable) describing the package to vulnerability match',
  ),
  'package_name?': type('string').describe('The name of the vulnerable package artifact'),
  'package_path?': type('string').describe(
    'The location (if applicable) of the vulnerable package in the container filesystem',
  ),
  'package_type?': type('string').describe('The type of vulnerable package'),
  'package_version?': type('string').describe('The version of the vulnerable package artifact'),
  'severity?': type('string').describe('The severity of the vulnerability'),
  'url?': type('string').describe('The url for more information about the vulnerability'),
  'vendor_data?': VendorDataListSchema,
  'vuln?': type('string').describe(
    'The vulnerability identifier, such as CVE-2017-100, or RHSA-2017123',
  ),
  'will_not_fix?': type('boolean').describe(
    'Whether a vendor will fix or not fix the vulnerability',
  ),
})

export type VulnerabilitySchema = typeof VulnerabilitySchema.infer

export const VulnerabilityListSchema = type(VulnerabilitySchema)
  .array()
  .describe('List of Vulnerability objects')

export type VulnerabilityListSchema = typeof VulnerabilityListSchema.infer

export const VulnerabilityResponseSchema = type({
  'imageDigest?': 'string',
  'vulnerabilities?': VulnerabilityListSchema,
  'vulnerability_type?': 'string',
}).describe('envelope containing list of vulnerabilities')

export type VulnerabilityResponseSchema = typeof VulnerabilityResponseSchema.infer
