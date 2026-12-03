import * as v from 'valibot'

export const AnalystDataIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AnalystDataIDSchema = v.InferOutput<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = v.picklist(['Note', 'Opinion', 'Relationship'])

export type AnalystDataTypeSchema = v.InferOutput<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = v.picklist([
  'Attribute',
  'Event',
  'EventReport',
  'GalaxyCluster',
  'Galaxy',
  'Object',
  'Note',
  'Opinion',
  'Relationship',
  'Organisation',
  'SharingGroup',
])

export type AnalystObjectTypeSchema = v.InferOutput<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['john.doe@admin.test'] }),
)

export type AnalystDataAuthorsSchema = v.InferOutput<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Provide more context'] }),
)

export type AnalystNoteNoteSchema = v.InferOutput<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = v.pipe(
  v.string(),
  v.description('RFC5646 Language code'),
  v.metadata({ examples: ['fr-BE'] }),
)

export type AnalystNoteLanguageSchema = v.InferOutput<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = v.pipe(
  v.pipe(
    v.number(),
    v.integer(),
    v.minValue(-2147483648),
    v.maxValue(2147483647),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.description(
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  ),
  v.metadata({ examples: [70] }),
)

export type AnalystNoteOpinionSchema = v.InferOutput<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
)

export type UUIDSchema = v.InferOutput<typeof UUIDSchema>

export const DistributionLevelIdSchema = v.pipe(
  v.picklist(['0', '1', '2', '3', '4', '5']),
  v.description(
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  ),
  v.metadata({ examples: ['4'] }),
)

export type DistributionLevelIdSchema = v.InferOutput<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupIntIdSchema = v.InferOutput<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export type SharingGroupUuidIdSchema = v.InferOutput<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = v.union([SharingGroupIntIdSchema, SharingGroupUuidIdSchema])

export type SharingGroupIdSchema = v.InferOutput<typeof SharingGroupIdSchema>

export const IsLockedSchema = v.boolean()

export type IsLockedSchema = v.InferOutput<typeof IsLockedSchema>

export const AnalystDataSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    object_uuid: UUIDSchema,
    object_type: AnalystObjectTypeSchema,
    authors: AnalystDataAuthorsSchema,
    org_uuid: UUIDSchema,
    orgc_uuid: UUIDSchema,
    created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
    modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    locked: IsLockedSchema,
  }),
)

export type AnalystDataSchema = v.InferOutput<typeof AnalystDataSchema>

export const AnalystNoteSchema = v.intersect([
  v.partial(
    v.object({
      note: AnalystNoteNoteSchema,
      language: AnalystNoteLanguageSchema,
      note_type_name: v.literal('Note'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystNoteSchema = v.InferOutput<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = v.intersect([
  v.partial(
    v.object({
      comment: AnalystNoteNoteSchema,
      opinion: AnalystNoteOpinionSchema,
      note_type_name: v.literal('Opinion'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystOpinionSchema = v.InferOutput<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = v.intersect([
  v.partial(
    v.object({
      related_object_uuid: UUIDSchema,
      related_object_type: AnalystObjectTypeSchema,
      relationship_type: v.pipe(v.string(), v.metadata({ examples: ['related-to'] })),
      note_type_name: v.literal('Relationship'),
    }),
  ),
  AnalystDataSchema,
])

export type AnalystRelationshipSchema = v.InferOutput<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = v.pipe(
  v.partial(
    v.object({
      Note: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Opinion: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      Relationship: v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  v.description('Minimal Analyst Data (notes, opinions and relationships).'),
)

export type MinimalAnalystDataSchema = v.InferOutput<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = v.pipe(
  v.pipe(v.array(v.object({})), v.maxLength(0)),
  v.description('Minimal Analyst Data'),
)

export type MinimalAnalystDataEmptySchema = v.InferOutput<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AttributeIdSchema = v.InferOutput<typeof AttributeIdSchema>

export const AttributeTypeSchema = v.picklist([
  'md5',
  'sha1',
  'sha256',
  'filename',
  'pdb',
  'filename|md5',
  'filename|sha1',
  'filename|sha256',
  'ip-src',
  'ip-dst',
  'hostname',
  'domain',
  'domain|ip',
  'email',
  'email-src',
  'eppn',
  'email-dst',
  'email-subject',
  'email-attachment',
  'email-body',
  'float',
  'git-commit-id',
  'url',
  'http-method',
  'user-agent',
  'ja3-fingerprint-md5',
  'jarm-fingerprint',
  'favicon-mmh3',
  'hassh-md5',
  'hasshserver-md5',
  'regkey',
  'regkey|value',
  'AS',
  'snort',
  'suricata',
  'bro',
  'zeek',
  'community-id',
  'pattern-in-file',
  'pattern-in-traffic',
  'pattern-in-memory',
  'pattern-filename',
  'pgp-public-key',
  'pgp-private-key',
  'yara',
  'stix2-pattern',
  'sigma',
  'gene',
  'kusto-query',
  'mime-type',
  'identity-card-number',
  'cookie',
  'vulnerability',
  'cpe',
  'weakness',
  'attachment',
  'malware-sample',
  'link',
  'comment',
  'text',
  'hex',
  'other',
  'named pipe',
  'mutex',
  'process-state',
  'target-user',
  'target-email',
  'target-machine',
  'target-org',
  'target-location',
  'target-external',
  'btc',
  'dash',
  'xmr',
  'iban',
  'bic',
  'bank-account-nr',
  'aba-rtn',
  'bin',
  'cc-number',
  'prtn',
  'phone-number',
  'threat-actor',
  'campaign-name',
  'campaign-id',
  'malware-type',
  'uri',
  'authentihash',
  'vhash',
  'ssdeep',
  'imphash',
  'telfhash',
  'pehash',
  'impfuzzy',
  'sha224',
  'sha384',
  'sha512',
  'sha512/224',
  'sha512/256',
  'sha3-224',
  'sha3-256',
  'sha3-384',
  'sha3-512',
  'tlsh',
  'cdhash',
  'filename|authentihash',
  'filename|vhash',
  'filename|ssdeep',
  'filename|imphash',
  'filename|impfuzzy',
  'filename|pehash',
  'filename|sha224',
  'filename|sha384',
  'filename|sha512',
  'filename|sha512/224',
  'filename|sha512/256',
  'filename|sha3-224',
  'filename|sha3-256',
  'filename|sha3-384',
  'filename|sha3-512',
  'filename|tlsh',
  'windows-scheduled-task',
  'windows-service-name',
  'windows-service-displayname',
  'whois-registrant-email',
  'whois-registrant-phone',
  'whois-registrant-name',
  'whois-registrant-org',
  'whois-registrar',
  'whois-creation-date',
  'x509-fingerprint-sha1',
  'x509-fingerprint-md5',
  'x509-fingerprint-sha256',
  'dns-soa-email',
  'size-in-bytes',
  'counter',
  'datetime',
  'port',
  'ip-dst|port',
  'ip-src|port',
  'hostname|port',
  'mac-address',
  'mac-eui-64',
  'email-dst-display-name',
  'email-src-display-name',
  'email-header',
  'email-reply-to',
  'email-x-mailer',
  'email-mime-boundary',
  'email-thread-index',
  'email-message-id',
  'github-username',
  'github-repository',
  'github-organisation',
  'jabber-id',
  'twitter-id',
  'dkim',
  'dkim-signature',
  'first-name',
  'middle-name',
  'last-name',
  'full-name',
  'date-of-birth',
  'place-of-birth',
  'gender',
  'passport-number',
  'passport-country',
  'passport-expiration',
  'redress-number',
  'nationality',
  'visa-number',
  'issue-date-of-the-visa',
  'primary-residence',
  'country-of-residence',
  'special-service-request',
  'frequent-flyer-number',
  'travel-details',
  'payment-details',
  'place-port-of-original-embarkation',
  'place-port-of-clearance',
  'place-port-of-onward-foreign-destination',
  'passenger-name-record-locator-number',
  'mobile-application-id',
  'chrome-extension-id',
  'edge-extension-id',
  'cortex',
  'boolean',
  'anonymised',
])

export type AttributeTypeSchema = v.InferOutput<typeof AttributeTypeSchema>

export const AttributeValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131071)),
  v.metadata({ examples: ['127.0.0.1'] }),
)

export type AttributeValueSchema = v.InferOutput<typeof AttributeValueSchema>

export const AttributeCategorySchema = v.picklist([
  'Internal reference',
  'Targeting data',
  'Antivirus detection',
  'Payload delivery',
  'Artifacts dropped',
  'Payload installation',
  'Persistence mechanism',
  'Network activity',
  'Payload type',
  'Attribution',
  'External analysis',
  'Financial fraud',
  'Support Tool',
  'Social network',
  'Person',
  'Other',
])

export type AttributeCategorySchema = v.InferOutput<typeof AttributeCategorySchema>

export const AttributeCommentSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['logged source ip'] }),
)

export type AttributeCommentSchema = v.InferOutput<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUIDSchema = v.InferOutput<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = v.pipe(
  v.string(),
  v.description('base64 representation of the attachment'),
)

export type AttributeAttachmentSchema = v.InferOutput<typeof AttributeAttachmentSchema>

export const EventIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventIdSchema = v.InferOutput<typeof EventIdSchema>

export const ObjectIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ObjectIdSchema = v.InferOutput<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['sensor'] }),
)

export type NullableObjectRelationSchema = v.InferOutput<typeof NullableObjectRelationSchema>

export const ToIDSSchema = v.optional(v.boolean(), true)

export type ToIDSSchema = v.InferOutput<typeof ToIDSSchema>

export const NullableTimestampSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), '0'),
  v.metadata({ examples: ['1617875568'] }),
)

export type NullableTimestampSchema = v.InferOutput<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = v.optional(v.boolean(), false)

export type SoftDeletedFlagSchema = v.InferOutput<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = v.optional(v.boolean(), false)

export type DisableCorrelationFlagSchema = v.InferOutput<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = v.pipe(
  v.optional(v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))), null),
  v.metadata({ examples: ['1581984000000000'] }),
)

export type NullableMicroTimestampSchema = v.InferOutput<typeof NullableMicroTimestampSchema>

export const TagIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TagIdSchema = v.InferOutput<typeof TagIdSchema>

export const TagNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['tlp:white'] }),
)

export type TagNameSchema = v.InferOutput<typeof TagNameSchema>

export const TagColourSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(7)),
  v.metadata({ examples: ['#ffffff'] }),
)

export type TagColourSchema = v.InferOutput<typeof TagColourSchema>

export const IsExportableSchema = v.optional(v.boolean(), true)

export type IsExportableSchema = v.InferOutput<typeof IsExportableSchema>

export const OrganisationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type OrganisationIdSchema = v.InferOutput<typeof OrganisationIdSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type UserIdSchema = v.InferOutput<typeof UserIdSchema>

export const HideTagFlagSchema = v.optional(v.boolean(), false)

export type HideTagFlagSchema = v.InferOutput<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
  v.metadata({ examples: ['12345'] }),
)

export type TagNumericalValueSchema = v.InferOutput<typeof TagNumericalValueSchema>

export const IsGalaxySchema = v.optional(v.boolean(), true)

export type IsGalaxySchema = v.InferOutput<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = v.optional(v.boolean(), true)

export type IsCustomGalaxySchema = v.InferOutput<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = v.optional(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  1,
)

export type IsInheritedSchema = v.InferOutput<typeof IsInheritedSchema>

export const TagNoIdSchema = v.partial(
  v.object({
    name: TagNameSchema,
    colour: TagColourSchema,
    exportable: IsExportableSchema,
    org_id: OrganisationIdSchema,
    user_id: UserIdSchema,
    hide_tag: HideTagFlagSchema,
    numerical_value: TagNumericalValueSchema,
    is_galaxy: IsGalaxySchema,
    is_custom_galaxy: IsCustomGalaxySchema,
    inherited: IsInheritedSchema,
  }),
)

export type TagNoIdSchema = v.InferOutput<typeof TagNoIdSchema>

export const TagSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: TagIdSchema })), TagNoIdSchema]),
  v.description(
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  ),
)

export type TagSchema = v.InferOutput<typeof TagSchema>

export const GalaxyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyIdSchema = v.InferOutput<typeof GalaxyIdSchema>

export const GalaxyNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Ransomware'] }),
)

export type GalaxyNameSchema = v.InferOutput<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ransomware'] }),
)

export type GalaxyTypeSchema = v.InferOutput<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Ransomware galaxy based on ...'] }),
)

export type GalaxyDescriptionSchema = v.InferOutput<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['1'] }),
)

export type GalaxyVersionSchema = v.InferOutput<typeof GalaxyVersionSchema>

export const IconSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['globe'] }),
)

export type IconSchema = v.InferOutput<typeof IconSchema>

export const GalaxyNamespaceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['misp'] }),
)

export type GalaxyNamespaceSchema = v.InferOutput<typeof GalaxyNamespaceSchema>

export const GalaxySchema = v.partial(
  v.object({
    id: GalaxyIdSchema,
    uuid: UUIDSchema,
    name: GalaxyNameSchema,
    type: GalaxyTypeSchema,
    description: GalaxyDescriptionSchema,
    version: GalaxyVersionSchema,
    icon: IconSchema,
    namespace: GalaxyNamespaceSchema,
    kill_chain_order: v.pipe(
      v.nullable(v.object({})),
      v.metadata({
        examples: [
          {
            'fraud-tactics': [
              'Initiation',
              'Target Compromise',
              'Perform Fraud',
              'Obtain Fraudulent Assets',
              'Assets Transfer',
              'Monetisation',
            ],
          },
        ],
      }),
    ),
  }),
)

export type GalaxySchema = v.InferOutput<typeof GalaxySchema>

export const AttributeNoIdSchema = v.partial(
  v.object({
    event_id: EventIdSchema,
    object_id: ObjectIdSchema,
    object_relation: NullableObjectRelationSchema,
    category: AttributeCategorySchema,
    type: AttributeTypeSchema,
    value: AttributeValueSchema,
    to_ids: ToIDSSchema,
    uuid: UUIDSchema,
    timestamp: NullableTimestampSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    comment: AttributeCommentSchema,
    deleted: SoftDeletedFlagSchema,
    disable_correlation: DisableCorrelationFlagSchema,
    first_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    last_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    Tag: v.array(TagSchema),
    Galaxy: v.array(GalaxySchema),
  }),
)

export type AttributeNoIdSchema = v.InferOutput<typeof AttributeNoIdSchema>

export const AttributeSchema = v.intersect([
  v.partial(v.object({ id: AttributeIdSchema })),
  AttributeNoIdSchema,
])

export type AttributeSchema = v.InferOutput<typeof AttributeSchema>

export const DecayingModelSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
      v.metadata({ examples: ['12345'] }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(255)),
      v.metadata({ examples: ['Phishing model'] }),
    ),
  }),
)

export type DecayingModelSchema = v.InferOutput<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = v.partial(
  v.object({
    lifetime: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [3] }),
    ),
    decay_speed: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [2.3] }),
    ),
    threshold: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [30] }),
    ),
    default_base_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [80] }),
    ),
    base_score_config: v.pipe(
      v.object({}),
      v.metadata({
        examples: [
          {
            'estimative-language:confidence-in-analytic-judgment': 0.25,
            'estimative-language:likelihood-probability': 0.25,
            'phishing:psychological-acceptability': 0.25,
            'phishing:state': 0.2,
          },
        ],
      }),
    ),
  }),
)

export type DecayingModelParametersSchema = v.InferOutput<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
        v.metadata({ examples: ['12345'] }),
      ),
      uuid: UUIDSchema,
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.metadata({ examples: ['Phishing model'] }),
      ),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(65535)),
        v.metadata({ examples: ['Simple model to rapidly decay phishing website.'] }),
      ),
      parameters: DecayingModelParametersSchema,
      attribute_types: v.array(AttributeTypeSchema),
      org_id: OrganisationIdSchema,
      enabled: v.boolean(),
      all_orgs: v.boolean(),
      ref: v.array(
        v.pipe(v.string(), v.metadata({ examples: ['https://arxiv.org/abs/1902.03914'] })),
      ),
      formula: v.literal('Polynomial'),
      version: v.pipe(v.string(), v.metadata({ examples: ['2'] })),
      default: v.boolean(),
      isEditable: v.boolean(),
    }),
  ),
  v.description(
    'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  ),
)

export type FullDecayingModelSchema = v.InferOutput<typeof FullDecayingModelSchema>

export const DecayScoreSchema = v.partial(
  v.object({
    score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [10.5] }),
    ),
    base_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [80] }),
    ),
    decayed: v.boolean(),
    DecayingModel: v.union([DecayingModelSchema, FullDecayingModelSchema]),
  }),
)

export type DecayScoreSchema = v.InferOutput<typeof DecayScoreSchema>

export const DecayScoreListSchema = v.array(DecayScoreSchema)

export type DecayScoreListSchema = v.InferOutput<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = v.intersect([
  AttributeSchema,
  v.partial(
    v.object({
      data: AttributeAttachmentSchema,
      event_uuid: UUIDSchema,
      decay_score: DecayScoreListSchema,
    }),
  ),
])

export type ExtendedAttributeSchema = v.InferOutput<typeof ExtendedAttributeSchema>

export const AttributeListSchema = v.array(AttributeSchema)

export type AttributeListSchema = v.InferOutput<typeof AttributeListSchema>

export const EventInfoSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['logged source ip'] }),
)

export type EventInfoSchema = v.InferOutput<typeof EventInfoSchema>

export const PublishedFlagSchema = v.optional(v.boolean(), false)

export type PublishedFlagSchema = v.InferOutput<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = v.pipe(
  v.picklist(['0', '1', '2']),
  v.description(
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  ),
)

export type AnalysisLevelIdSchema = v.InferOutput<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['321'] }),
)

export type EventAttributeCountSchema = v.InferOutput<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = v.boolean()

export type EventProposalEmailLockSchema = v.InferOutput<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = v.pipe(
  v.picklist(['1', '2', '3', '4']),
  v.description(
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  ),
)

export type ThreatLevelIdSchema = v.InferOutput<typeof ThreatLevelIdSchema>

export const TimestampSchema = v.pipe(
  v.optional(v.pipe(v.string(), v.regex(/^\d+$/)), '0'),
  v.metadata({ examples: ['1617875568'] }),
)

export type TimestampSchema = v.InferOutput<typeof TimestampSchema>

export const ExtendsUUIDSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(36))),
  v.metadata({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] }),
)

export type ExtendsUUIDSchema = v.InferOutput<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = v.partial(
  v.object({
    org_id: OrganisationIdSchema,
    distribution: DistributionLevelIdSchema,
    info: EventInfoSchema,
    orgc_id: OrganisationIdSchema,
    uuid: UUIDSchema,
    date: v.pipe(v.string(), v.metadata({ examples: ['1991-01-15'] })),
    published: PublishedFlagSchema,
    analysis: AnalysisLevelIdSchema,
    attribute_count: EventAttributeCountSchema,
    timestamp: NullableTimestampSchema,
    sharing_group_id: SharingGroupIdSchema,
    proposal_email_lock: EventProposalEmailLockSchema,
    locked: IsLockedSchema,
    threat_level_id: ThreatLevelIdSchema,
    publish_timestamp: TimestampSchema,
    sighting_timestamp: TimestampSchema,
    disable_correlation: DisableCorrelationFlagSchema,
    extends_uuid: ExtendsUUIDSchema,
    event_creator_email: v.pipe(v.string(), v.email()),
  }),
)

export type EventNoIdSchema = v.InferOutput<typeof EventNoIdSchema>

export const EventSchema = v.intersect([
  v.partial(v.object({ id: EventIdSchema })),
  EventNoIdSchema,
])

export type EventSchema = v.InferOutput<typeof EventSchema>

export const ObjectNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(131071)),
  v.metadata({ examples: ['ail-leak'] }),
)

export type ObjectNameSchema = v.InferOutput<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = v.string()

export type ObjectMetaCategorySchema = v.InferOutput<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = v.string()

export type ObjectDescriptionSchema = v.InferOutput<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['1'] }),
)

export type ObjectTemplateVersionSchema = v.InferOutput<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = v.partial(
  v.object({
    id: ObjectIdSchema,
    name: ObjectNameSchema,
    'meta-category': ObjectMetaCategorySchema,
    description: ObjectDescriptionSchema,
    template_uuid: UUIDSchema,
    template_version: ObjectTemplateVersionSchema,
    event_id: EventIdSchema,
    uuid: UUIDSchema,
    timestamp: TimestampSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    comment: v.string(),
    deleted: v.boolean(),
    first_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    last_seen: v.union([
      NullableMicroTimestampSchema,
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
    Attribute: v.array(AttributeSchema),
  }),
)

export type ObjectSchema = v.InferOutput<typeof ObjectSchema>

export const TagListSchema = v.array(TagSchema)

export type TagListSchema = v.InferOutput<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = v.intersect([
  ExtendedAttributeSchema,
  v.partial(v.object({ Event: EventSchema, Object: ObjectSchema, Tag: TagListSchema })),
])

export type AttributeRestSearchListItemSchema = v.InferOutput<
  typeof AttributeRestSearchListItemSchema
>

export const AttributeRestSearchListSchema = v.array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchListSchema = v.InferOutput<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = v.pipe(
  v.object({}),
  v.description(
    'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  ),
  v.metadata({ examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]] }),
)

export type AttributeStatisticsResponseSchema = v.InferOutput<
  typeof AttributeStatisticsResponseSchema
>

export const DescribeAttributeTypesResponseSchema = v.pipe(
  v.partial(
    v.object({
      sane_defaults: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              md5: { default_category: 'Payload delivery', to_ids: 1 },
              pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
            },
          ],
        }),
      ),
      types: v.array(AttributeTypeSchema),
      categories: v.array(AttributeCategorySchema),
      category_type_mappings: v.pipe(
        v.object({}),
        v.metadata({
          examples: [
            {
              'Internal reference': ['text', 'link', 'comment', 'other'],
              'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
            },
          ],
        }),
      ),
    }),
  ),
  v.description('Lists available attribute types, default categories and category-type mappings.'),
)

export type DescribeAttributeTypesResponseSchema = v.InferOutput<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = v.nullable(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(1)),
)

export type PageSearchFilterSchema = v.InferOutput<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = v.pipe(
  v.nullable(
    v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647), v.minValue(0)),
  ),
  v.description(
    "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  ),
)

export type LimitSearchFilterSchema = v.InferOutput<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ORGNAME'] }),
)

export type OrganisationNameSchema = v.InferOutput<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = v.nullable(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['tlp:amber'] }))),
)

export type TagsRestSearchFilterSchema = v.InferOutput<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description(
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  ),
  v.metadata({ examples: ['malware'] }),
)

export type SearchAllRestSearchFilterSchema = v.InferOutput<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.description(
    'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  ),
)

export type DateRestSearchFilterSchema = v.InferOutput<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = v.pipe(
  v.nullable(v.union([v.pipe(v.number(), v.integer()), v.string()])),
  v.description(
    'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  ),
)

export type LastRestSearchFilterSchema = v.InferOutput<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Extends the response with the base64 representation of the attachment, if there is one',
  ),
)

export type WithAttachmentsRestSearchFilterSchema = v.InferOutput<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Should the warning list be enforced. Adds blocked field for matching attributes'),
)

export type EnforceWarninglistRestSearchFilterSchema = v.InferOutput<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = v.nullable(v.boolean())

export type ToIDSRestSearchFlagSchema = v.InferOutput<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  ),
)

export type SoftDeletedFlagValuesToIncludeSchema = v.InferOutput<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = v.pipe(
  v.nullable(v.any()),
  v.description('Sharing group ID(s), either as single string or list of IDs'),
)

export type SharingGroupIDRestSearchFilterSchema = v.InferOutput<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description('Specify the decaying model from which the decaying score should be calculated'),
)

export type DecayingModelRestSearchFilterSchema = v.InferOutput<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = v.pipe(
  v.string(),
  v.description('An alias to override on-the-fly the threshold of the decaying model'),
)

export type DecayingModelScoreRestSearchFilterSchema = v.InferOutput<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include matching eventUuids in the response'),
)

export type IncludeEventUUIDRestSearchFlagSchema = v.InferOutput<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include tags of matching events in the response'),
)

export type IncludeEventTagsRestSearchFlagSchema = v.InferOutput<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include proposals of matching events in the response'),
)

export type IncludeProposalsRestSearchFlagSchema = v.InferOutput<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = v.pipe(
  v.array(v.pipe(v.string(), v.metadata({ examples: ['id'] }))),
  v.description('List of properties that will be selected in the CSV export'),
)

export type RequestedAttributesRestSearchFilterSchema = v.InferOutput<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Adds events context fields in the CSV export'),
)

export type IncludeContextRestSearchFlagSchema = v.InferOutput<
  typeof IncludeContextRestSearchFlagSchema
>

export const HeaderlessRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Removes header in the CSV export'),
)

export type HeaderlessRestSearchFlagSchema = v.InferOutput<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = v.nullable(v.boolean())

export type IncludeWarninglistHitsRestSearchFlagSchema = v.InferOutput<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({ examples: ['mitre-attack'] }),
)

export type AttackGalaxyRestSearchFilterSchema = v.InferOutput<
  typeof AttackGalaxyRestSearchFilterSchema
>

export const ObjectRelationRestSearchFilterSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Filter by the attribute object relation value'),
  v.metadata({ examples: ['filepath'] }),
)

export type ObjectRelationRestSearchFilterSchema = v.InferOutput<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Extend response with Sightings DB results if the module is enabled'),
)

export type IncludeSightingDbRestSearchFlagSchema = v.InferOutput<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = v.nullable(v.boolean())

export type IncludeCorrelationsRestSearchFlagSchema = v.InferOutput<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include all enabled decaying score'),
)

export type IncludeDecayScoreRestSearchFlagSchema = v.InferOutput<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include all model information of matching events in the response'),
)

export type IncludeFullModelRestSearchFlagSchema = v.InferOutput<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Should the decayed elements by excluded'),
)

export type ExcludeDecayedRestSearchFlagSchema = v.InferOutput<
  typeof ExcludeDecayedRestSearchFlagSchema
>

export const AttributesRestSearchReturnFormatSchema = v.pipe(
  v.picklist([
    'json',
    'xml',
    'csv',
    'text',
    'stix',
    'stix2',
    'stix-json',
    'hashes',
    'cache',
    'count',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'text',
    'yara',
    'yara-json',
  ]),
  v.description('Format of the response payload'),
)

export type AttributesRestSearchReturnFormatSchema = v.InferOutput<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = v.partial(
  v.object({
    page: PageSearchFilterSchema,
    limit: LimitSearchFilterSchema,
    value: AttributeValueSchema,
    value1: AttributeValueSchema,
    value2: AttributeValueSchema,
    type: AttributeTypeSchema,
    category: AttributeCategorySchema,
    org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
    tags: TagsRestSearchFilterSchema,
    searchall: SearchAllRestSearchFilterSchema,
    from: DateRestSearchFilterSchema,
    to: DateRestSearchFilterSchema,
    last: LastRestSearchFilterSchema,
    eventid: EventIdSchema,
    withAttachments: WithAttachmentsRestSearchFilterSchema,
    uuid: UUIDSchema,
    publish_timestamp: TimestampSchema,
    published: PublishedFlagSchema,
    timestamp: TimestampSchema,
    attribute_timestamp: TimestampSchema,
    enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
    to_ids: ToIDSRestSearchFlagSchema,
    deleted: SoftDeletedFlagValuesToIncludeSchema,
    event_timestamp: TimestampSchema,
    threat_level_id: ThreatLevelIdSchema,
    eventinfo: v.pipe(v.string(), v.description('Quick event description')),
    sharinggroup: SharingGroupIDRestSearchFilterSchema,
    decayingModel: DecayingModelRestSearchFilterSchema,
    score: DecayingModelScoreRestSearchFilterSchema,
    first_seen: v.pipe(
      v.string(),
      v.description(
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      ),
    ),
    last_seen: v.pipe(
      v.string(),
      v.description(
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
      ),
    ),
    includeEventUuid: IncludeEventUUIDRestSearchFlagSchema,
    includeEventTags: IncludeEventTagsRestSearchFlagSchema,
    includeProposals: IncludeProposalsRestSearchFlagSchema,
    requested_attributes: RequestedAttributesRestSearchFilterSchema,
    includeContext: IncludeContextRestSearchFlagSchema,
    headerless: HeaderlessRestSearchFlagSchema,
    includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
    attackGalaxy: AttackGalaxyRestSearchFilterSchema,
    object_relation: ObjectRelationRestSearchFilterSchema,
    includeSightings: IncludeSightingDbRestSearchFlagSchema,
    includeCorrelations: IncludeCorrelationsRestSearchFlagSchema,
    modelOverrides: DecayingModelParametersSchema,
    includeDecayScore: IncludeDecayScoreRestSearchFlagSchema,
    includeFullModel: IncludeFullModelRestSearchFlagSchema,
    excludeDecayed: ExcludeDecayedRestSearchFlagSchema,
    returnFormat: AttributesRestSearchReturnFormatSchema,
  }),
)

export type AttributeRestSearchFilterSchema = v.InferOutput<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = v.partial(
  v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
)

export type EventOrganisationSchema = v.InferOutput<typeof EventOrganisationSchema>

export const EventTagIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventTagIdSchema = v.InferOutput<typeof EventTagIdSchema>

export const IsLocalSchema = v.boolean()

export type IsLocalSchema = v.InferOutput<typeof IsLocalSchema>

export const EventTagSchema = v.partial(
  v.object({
    id: EventTagIdSchema,
    event_id: EventIdSchema,
    tag_id: TagIdSchema,
    local: IsLocalSchema,
    Tag: TagSchema,
  }),
)

export type EventTagSchema = v.InferOutput<typeof EventTagSchema>

export const EventTagListSchema = v.array(EventTagSchema)

export type EventTagListSchema = v.InferOutput<typeof EventTagListSchema>

export const EventReportIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type EventReportIdSchema = v.InferOutput<typeof EventReportIdSchema>

export const EventReportNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Report of the incident'] }),
)

export type EventReportNameSchema = v.InferOutput<typeof EventReportNameSchema>

export const EventReportValueSchema = v.string()

export type EventReportValueSchema = v.InferOutput<typeof EventReportValueSchema>

export const EventReportNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    event_id: EventIdSchema,
    name: EventReportNameSchema,
    content: EventReportValueSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    timestamp: NullableTimestampSchema,
    deleted: SoftDeletedFlagSchema,
  }),
)

export type EventReportNoIdSchema = v.InferOutput<typeof EventReportNoIdSchema>

export const EventReportSchema = v.intersect([
  v.partial(v.object({ id: EventReportIdSchema })),
  EventReportNoIdSchema,
])

export type EventReportSchema = v.InferOutput<typeof EventReportSchema>

export const FeedIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type FeedIdSchema = v.InferOutput<typeof FeedIdSchema>

export const FeedNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['CIRCL OSINT Feed'] }),
)

export type FeedNameSchema = v.InferOutput<typeof FeedNameSchema>

export const FeedProviderSchema = v.pipe(v.string(), v.metadata({ examples: ['CIRCL'] }))

export type FeedProviderSchema = v.InferOutput<typeof FeedProviderSchema>

export const FeedUrlSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['https://www.circl.lu/doc/misp/feed-osint'] }),
)

export type FeedUrlSchema = v.InferOutput<typeof FeedUrlSchema>

export const FeedRulesSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Stringified JSON filter rules.'),
  v.metadata({
    examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
  }),
)

export type FeedRulesSchema = v.InferOutput<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = v.boolean()

export type FeedEnabledFlagSchema = v.InferOutput<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = v.boolean()

export type IsDefaultSchema = v.InferOutput<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = v.picklist(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormatSchema = v.InferOutput<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = v.pipe(
  v.boolean(),
  v.description('target_event option might be considered'),
)

export type FeedFixedEventSchema = v.InferOutput<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = v.pipe(
  v.boolean(),
  v.description('Merge attributes (only add new attribute, remove revoked attributes)'),
)

export type FeedDeltaMergeFlagSchema = v.InferOutput<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to Off for this feed'),
)

export type FeedOverrideIDSFlagSchema = v.InferOutput<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = v.pipe(
  v.nullable(v.string()),
  v.metadata({
    examples: [
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
    ],
  }),
)

export type FeedSettingsSchema = v.InferOutput<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = v.pipe(
  v.picklist(['local', 'network']),
  v.description(
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  ),
)

export type FeedInputSourceSchema = v.InferOutput<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to Off for this feed'),
)

export type FeedDeleteLocalFileFlagSchema = v.InferOutput<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = v.pipe(
  v.boolean(),
  v.description('The lookup will not be visible in the feed correlation'),
)

export type FeedLookupVisibleFlagSchema = v.InferOutput<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Headers to be passed with the requests. All separated by \n'),
  v.metadata({ examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'] }),
)

export type FeedHeadersSchema = v.InferOutput<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = v.pipe(v.boolean(), v.description('The feed is cached'))

export type FeedCachingEnabledFlagSchema = v.InferOutput<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = v.pipe(
  v.boolean(),
  v.description('The IDS flags will be set to On for this feed'),
)

export type FeedForceToIDSFlagSchema = v.InferOutput<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = v.nullable(v.union([TimestampSchema, v.boolean()]))

export type FeedCacheTimestampSchema = v.InferOutput<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = v.partial(
  v.object({
    name: FeedNameSchema,
    provider: FeedProviderSchema,
    url: FeedUrlSchema,
    rules: FeedRulesSchema,
    enabled: FeedEnabledFlagSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    tag_id: TagIdSchema,
    default: IsDefaultSchema,
    source_format: FeedSourceFormatSchema,
    fixed_event: FeedFixedEventSchema,
    delta_merge: FeedDeltaMergeFlagSchema,
    event_id: EventIdSchema,
    publish: PublishedFlagSchema,
    override_ids: FeedOverrideIDSFlagSchema,
    settings: FeedSettingsSchema,
    input_source: FeedInputSourceSchema,
    delete_local_file: FeedDeleteLocalFileFlagSchema,
    lookup_visible: FeedLookupVisibleFlagSchema,
    headers: FeedHeadersSchema,
    caching_enabled: FeedCachingEnabledFlagSchema,
    force_to_ids: FeedForceToIDSFlagSchema,
    orgc_id: OrganisationIdSchema,
    cache_timestamp: FeedCacheTimestampSchema,
  }),
)

export type FeedNoIdSchema = v.InferOutput<typeof FeedNoIdSchema>

export const FeedSchema = v.intersect([v.partial(v.object({ id: FeedIdSchema })), FeedNoIdSchema])

export type FeedSchema = v.InferOutput<typeof FeedSchema>

type ExtendedEventType = v.InferOutput<typeof EventSchema> & {
  Feed?: v.InferOutput<typeof FeedSchema> | undefined
  Org?: v.InferOutput<typeof EventOrganisationSchema> | undefined
  Orgc?: v.InferOutput<typeof EventOrganisationSchema> | undefined
  Attribute?: v.InferOutput<typeof AttributeListSchema> | undefined
  ShadowAttribute?: v.InferOutput<typeof AttributeListSchema> | undefined
  RelatedEvent?: { Event?: ExtendedEventType | undefined }[] | undefined
  Galaxy?: v.InferOutput<typeof GalaxySchema>[] | undefined
  Object?: v.InferOutput<typeof ObjectSchema>[] | undefined
  EventReport?: v.InferOutput<typeof EventReportSchema>[] | undefined
  Tag?: v.InferOutput<typeof TagListSchema> | undefined
}

export const ExtendedEventSchema: v.GenericSchema<ExtendedEventType> = v.intersect([
  EventSchema,
  v.partial(
    v.object({
      Feed: FeedSchema,
      Org: EventOrganisationSchema,
      Orgc: EventOrganisationSchema,
      Attribute: AttributeListSchema,
      ShadowAttribute: AttributeListSchema,
      RelatedEvent: v.array(v.partial(v.object({ Event: v.lazy(() => ExtendedEventSchema) }))),
      Galaxy: v.array(GalaxySchema),
      Object: v.array(ObjectSchema),
      EventReport: v.array(EventReportSchema),
      Tag: TagListSchema,
    }),
  ),
])

export type ExtendedEventSchema = v.InferOutput<typeof ExtendedEventSchema>

export const EditedEventSchema = v.partial(
  v.object({
    Event: v.intersect([
      ExtendedEventSchema,
      v.partial(
        v.object({
          event_creator_email: v.pipe(v.string(), v.email()),
          Galaxy: v.array(GalaxySchema),
          Object: v.array(ObjectSchema),
          EventReport: v.array(EventReportSchema),
          Tag: v.array(TagSchema),
        }),
      ),
    ]),
  }),
)

export type EditedEventSchema = v.InferOutput<typeof EditedEventSchema>

export const SlimEventSchema = v.object({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: v.optional(UUIDSchema),
})

export type SlimEventSchema = v.InferOutput<typeof SlimEventSchema>

export const EventListSchema = v.array(EventSchema)

export type EventListSchema = v.InferOutput<typeof EventListSchema>

export const ExtendedEventListSchema = v.array(ExtendedEventSchema)

export type ExtendedEventListSchema = v.InferOutput<typeof ExtendedEventListSchema>

export const SlimEventListSchema = v.array(SlimEventSchema)

export type SlimEventListSchema = v.InferOutput<typeof SlimEventListSchema>

export const EventRestSearchListSchema = v.array(
  v.partial(v.object({ Event: v.intersect([ExtendedEventSchema, SlimEventSchema]) })),
)

export type EventRestSearchListSchema = v.InferOutput<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['sensor'] }),
)

export type ObjectRelationSchema = v.InferOutput<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = v.intersect([
  ObjectSchema,
  v.partial(
    v.object({
      Event: v.partial(
        v.object({
          id: EventIdSchema,
          info: EventInfoSchema,
          org_id: OrganisationIdSchema,
          orgc_id: OrganisationIdSchema,
        }),
      ),
    }),
  ),
])

export type ExtendedObjectSchema = v.InferOutput<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ObjectTemplateIdSchema = v.InferOutput<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = v.partial(v.object({ Object: ObjectSchema }))

export type ObjectRestSearchListSchema = v.InferOutput<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include also exportable tags'),
)

export type IncludeAllTagsRestSearchFilterSchema = v.InferOutput<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description(
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  ),
)

export type AllowProposalBlockingRestSearchFlagSchema = v.InferOutput<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description(
    'Will only return the metadata of the given query scope, contained data is omitted.',
  ),
)

export type MetadataRestSearchFilterSchema = v.InferOutput<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = v.pipe(
  v.literal('json'),
  v.description('Format of the response payload'),
)

export type ObjectsRestSearchReturnFormatSchema = v.InferOutput<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = v.object({
  page: v.optional(PageSearchFilterSchema),
  limit: v.optional(LimitSearchFilterSchema),
  quickFilter: v.optional(SearchAllRestSearchFilterSchema),
  searchall: v.optional(SearchAllRestSearchFilterSchema),
  timestamp: v.optional(TimestampSchema),
  object_name: v.optional(ObjectNameSchema),
  object_template_uuid: v.optional(UUIDSchema),
  object_template_version: v.optional(ObjectTemplateVersionSchema),
  eventid: v.optional(EventIdSchema),
  eventinfo: v.optional(EventInfoSchema),
  ignore: v.pipe(
    v.optional(v.boolean(), false),
    v.description('If true matches both true and false values for `to_ids` and `published`'),
  ),
  from: v.optional(DateRestSearchFilterSchema),
  to: v.optional(DateRestSearchFilterSchema),
  date: v.optional(DateRestSearchFilterSchema),
  tags: v.optional(TagsRestSearchFilterSchema),
  last: v.optional(LastRestSearchFilterSchema),
  event_timestamp: v.optional(TimestampSchema),
  publish_timestamp: v.optional(TimestampSchema),
  org: v.optional(v.union([OrganisationIdSchema, OrganisationNameSchema])),
  uuid: v.optional(UUIDSchema),
  value: v.optional(AttributeValueSchema),
  type: v.optional(AttributeTypeSchema),
  category: v.optional(AttributeCategorySchema),
  object_relation: v.optional(ObjectRelationRestSearchFilterSchema),
  attribute_timestamp: v.optional(TimestampSchema),
  first_seen: v.optional(NullableMicroTimestampSchema),
  last_seen: v.optional(NullableMicroTimestampSchema),
  comment: v.optional(AttributeCommentSchema),
  to_ids: v.optional(ToIDSRestSearchFlagSchema),
  published: v.optional(PublishedFlagSchema),
  deleted: v.optional(SoftDeletedFlagSchema),
  withAttachments: v.optional(WithAttachmentsRestSearchFilterSchema),
  enforceWarninglist: v.optional(EnforceWarninglistRestSearchFilterSchema),
  includeAllTags: v.optional(IncludeAllTagsRestSearchFilterSchema),
  includeEventUuid: v.optional(IncludeEventUUIDRestSearchFlagSchema),
  include_event_uuid: v.optional(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: v.optional(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: v.optional(IncludeProposalsRestSearchFlagSchema),
  includeWarninglistHits: v.optional(IncludeWarninglistHitsRestSearchFlagSchema),
  includeContext: v.optional(IncludeContextRestSearchFlagSchema),
  includeSightings: v.optional(IncludeContextRestSearchFlagSchema),
  includeSightingdb: v.optional(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: v.optional(IncludeCorrelationsRestSearchFlagSchema),
  includeDecayScore: v.optional(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: v.optional(IncludeFullModelRestSearchFlagSchema),
  allow_proposal_blocking: v.optional(AllowProposalBlockingRestSearchFlagSchema),
  metadata: v.optional(MetadataRestSearchFilterSchema),
  attackGalaxy: v.optional(AttackGalaxyRestSearchFilterSchema),
  excludeDecayed: v.optional(ExcludeDecayedRestSearchFlagSchema),
  decayingModel: v.optional(DecayingModelRestSearchFilterSchema),
  modelOverrides: v.optional(DecayingModelParametersSchema),
  score: v.optional(DecayingModelScoreRestSearchFilterSchema),
  returnFormat: v.optional(ObjectsRestSearchReturnFormatSchema),
})

export type ObjectRestSearchFilterSchema = v.InferOutput<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type SightingIdSchema = v.InferOutput<typeof SightingIdSchema>

export const SightingSchema = v.partial(
  v.object({
    id: SightingIdSchema,
    attribute_id: AttributeIdSchema,
    event_id: EventIdSchema,
    org_id: OrganisationIdSchema,
    date_sighting: TimestampSchema,
    uuid: UUIDSchema,
    source: v.string(),
    type: v.string(),
    attribute_uuid: UUIDSchema,
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, uuid: UUIDSchema, name: OrganisationNameSchema }),
    ),
  }),
)

export type SightingSchema = v.InferOutput<typeof SightingSchema>

export const GalaxyClusterIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyClusterIdSchema = v.InferOutput<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Brute Force - T1110'] }),
)

export type GalaxyClusterValueSchema = v.InferOutput<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['mitre-enterprise-attack-attack-pattern'] }),
)

export type GalaxyClusterTypeSchema = v.InferOutput<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({
    examples: [
      'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
    ],
  }),
)

export type GalaxyClusterDescriptionSchema = v.InferOutput<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['https://github.com/mitre/cti'] }),
)

export type GalaxyClusterSourceSchema = v.InferOutput<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['MITRE'] })),
)

export type GalaxyClusterAuthorsSchema = v.InferOutput<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['1'] }),
)

export type GalaxyClusterVersionSchema = v.InferOutput<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type GalaxyElementIdSchema = v.InferOutput<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['categories'] }),
)

export type GalaxyElementKeySchema = v.InferOutput<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Military'] }),
)

export type GalaxyElementValueSchema = v.InferOutput<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = v.partial(
  v.object({
    id: GalaxyElementIdSchema,
    galaxy_cluster_id: GalaxyClusterIdSchema,
    key: GalaxyElementKeySchema,
    value: GalaxyElementValueSchema,
  }),
)

export type GalaxyElementSchema = v.InferOutput<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = v.array(GalaxyElementSchema)

export type GalaxyElementListSchema = v.InferOutput<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = v.array(GalaxyElementSchema)

export type GalaxyClusterRelationListSchema = v.InferOutput<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    collection_uuid: UUIDSchema,
    type: GalaxyClusterTypeSchema,
    value: GalaxyClusterValueSchema,
    tag_name: TagNameSchema,
    description: GalaxyClusterDescriptionSchema,
    galaxy_id: GalaxyIdSchema,
    source: GalaxyClusterSourceSchema,
    authors: GalaxyClusterAuthorsSchema,
    version: GalaxyClusterVersionSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    org_id: OrganisationIdSchema,
    orgc_id: OrganisationIdSchema,
    default: IsDefaultSchema,
    locked: IsLockedSchema,
    extends_uuid: ExtendsUUIDSchema,
    extends_version: GalaxyClusterVersionSchema,
    published: PublishedFlagSchema,
    deleted: SoftDeletedFlagSchema,
    GalaxyElement: v.array(GalaxyElementSchema),
  }),
)

export type GalaxyClusterNoIdSchema = v.InferOutput<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = v.intersect([
  GalaxyClusterNoIdSchema,
  v.partial(v.object({ Galaxy: v.partial(v.object({ uuid: UUIDSchema })) })),
])

export type GalaxyClusterNoIdWithGalaxySchema = v.InferOutput<
  typeof GalaxyClusterNoIdWithGalaxySchema
>

export const GalaxyClusterSchema = v.pipe(
  v.intersect([v.partial(v.object({ id: GalaxyClusterIdSchema })), GalaxyClusterNoIdSchema]),
  v.description(
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  ),
)

export type GalaxyClusterSchema = v.InferOutput<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
  v.metadata({ examples: ['ADMIN'] }),
)

export type OrganisationTypeSchema = v.InferOutput<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = v.partial(
  v.object({
    name: OrganisationNameSchema,
    date_created: v.pipe(v.string(), v.metadata({ examples: ['2021-06-14 14:29:19'] })),
    date_modified: v.pipe(v.string(), v.metadata({ examples: ['2021-06-14 14:29:19'] })),
    description: v.string(),
    type: OrganisationTypeSchema,
    nationality: v.string(),
    sector: v.string(),
    created_by: UserIdSchema,
    uuid: v.string(),
    contacts: v.nullable(v.string()),
    local: v.boolean(),
    restricted_to_domain: v.array(
      v.pipe(
        v.string(),
        v.regex(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    ),
    landingpage: v.nullable(v.string()),
    user_count: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/))),
      v.metadata({ examples: ['3'] }),
    ),
    created_by_email: v.nullable(v.string()),
  }),
)

export type OrganisationNoIdSchema = v.InferOutput<typeof OrganisationNoIdSchema>

export const OrganisationSchema = v.intersect([
  v.partial(v.object({ id: OrganisationIdSchema })),
  OrganisationNoIdSchema,
])

export type OrganisationSchema = v.InferOutput<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = v.pipe(
  v.intersect([
    GalaxyClusterSchema,
    v.partial(
      v.object({
        Galaxy: GalaxySchema,
        GalaxyClusterRelation: GalaxyClusterRelationListSchema,
        Org: OrganisationSchema,
        Orgc: OrganisationSchema,
        tag_count: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        tag_id: TagIdSchema,
      }),
    ),
  ]),
  v.description("A galaxy cluster with all it's details."),
)

export type ExtendedGalaxyClusterSchema = v.InferOutput<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = v.pipe(
  v.partial(v.object({ Galaxy: GalaxySchema, GalaxyCluster: v.array(GalaxyClusterSchema) })),
  v.description("A galaxy with it's galaxy cluster details."),
)

export type ExtendedGalaxySchema = v.InferOutput<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = v.pipe(
  v.partial(
    v.object({
      name: GalaxyNameSchema,
      type: GalaxyTypeSchema,
      authors: GalaxyClusterAuthorsSchema,
      version: v.union([v.boolean(), GalaxyClusterVersionSchema]),
      uuid: UUIDSchema,
      source: GalaxyClusterSourceSchema,
      values: v.array(
        v.partial(
          v.object({
            description: GalaxyClusterDescriptionSchema,
            uuid: UUIDSchema,
            value: GalaxyClusterValueSchema,
            extends_uuid: ExtendsUUIDSchema,
            extends_Version: GalaxyClusterVersionSchema,
            meta: v.pipe(
              v.object({}),
              v.description(
                'Each Galaxy element associated to this cluster represents a key-value property.',
              ),
              v.metadata({
                examples: [
                  [
                    { categories: 'botnet' },
                    { refs: 'http://example.com' },
                    { aliases: ['malware', 'win32', 'windows'] },
                    { topics: ['Windows', 'Malware'] },
                  ],
                ],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.description('Galaxy and clusters representation in misp-galaxy format.'),
)

export type GalaxyMispFormatSchema = v.InferOutput<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = v.pipe(
  v.string(),
  v.description(
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  ),
  v.metadata({ examples: ['botnet'] }),
)

export type GalaxyValueSearchFilterSchema = v.InferOutput<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = v.partial(
  v.object({ GalaxyCluster: GalaxyClusterNoIdWithGalaxySchema }),
)

export type ImportGalaxyClusterItemSchema = v.InferOutput<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TagCollectionIdSchema = v.InferOutput<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TaxonomyIdSchema = v.InferOutput<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = v.pipe(v.string(), v.metadata({ examples: ['tlp'] }))

export type TaxonomyNamespaceSchema = v.InferOutput<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  }),
)

export type TaxonomyDescriptionSchema = v.InferOutput<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['5'] }),
)

export type TaxonomyVersionSchema = v.InferOutput<typeof TaxonomyVersionSchema>

export const TaxonomySchema = v.partial(
  v.object({
    id: TaxonomyIdSchema,
    namespace: TaxonomyNamespaceSchema,
    description: TaxonomyDescriptionSchema,
    version: TaxonomyVersionSchema,
    enabled: v.boolean(),
    exclusive: v.boolean(),
    required: v.boolean(),
  }),
)

export type TaxonomySchema = v.InferOutput<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type TaxonomyPredicateIdSchema = v.InferOutput<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = v.pipe(v.string(), v.metadata({ examples: ['white'] }))

export type TaxonomyPredicateValueSchema = v.InferOutput<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
  }),
)

export type TaxonomyPredicateExpandedSchema = v.InferOutput<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  }),
)

export type TaxonomyPredicateDescriptionSchema = v.InferOutput<
  typeof TaxonomyPredicateDescriptionSchema
>

export const TaxonomyPredicateSchema = v.partial(
  v.object({
    id: TaxonomyPredicateIdSchema,
    taxonomy_id: TaxonomyIdSchema,
    value: TaxonomyPredicateValueSchema,
    expanded: TaxonomyPredicateExpandedSchema,
    colour: v.pipe(v.string(), v.metadata({ examples: ['#ffffff'] })),
    description: TaxonomyPredicateDescriptionSchema,
    exclusive: v.boolean(),
    numerical_value: v.nullable(v.pipe(v.number(), v.integer())),
  }),
)

export type TaxonomyPredicateSchema = v.InferOutput<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = v.partial(
  v.object({
    Tag: TagSchema,
    Taxonomy: TaxonomySchema,
    TaxonomyPredicate: TaxonomyPredicateSchema,
    GalaxyCluster: GalaxyClusterSchema,
  }),
)

export type ExtendedTagSchema = v.InferOutput<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = v.partial(
  v.object({ value: TaxonomyPredicateValueSchema, expanded: TaxonomyPredicateExpandedSchema }),
)

export type TaxonomyPredicateExportSchema = v.InferOutput<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = v.partial(
  v.object({
    value: v.pipe(v.string(), v.metadata({ examples: ['spam'] })),
    expanded: v.pipe(v.string(), v.metadata({ examples: ['spam'] })),
    description: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
        ],
      }),
    ),
  }),
)

export type TaxonomyEntryExportSchema = v.InferOutput<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = v.partial(
  v.object({ predicate: TaxonomyPredicateValueSchema, entry: v.array(TaxonomyEntryExportSchema) }),
)

export type TaxonomyValueExportSchema = v.InferOutput<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = v.partial(
  v.object({
    tag: TagNameSchema,
    expanded: v.string(),
    description: v.string(),
    exclusive_predicate: v.boolean(),
    existing_tag: v.boolean(),
  }),
)

export type TaxonomyEntrySchema = v.InferOutput<typeof TaxonomyEntrySchema>

export const ServerIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ServerIdSchema = v.InferOutput<typeof ServerIdSchema>

export const RoleIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type RoleIdSchema = v.InferOutput<typeof RoleIdSchema>

export const UserNoIdSchema = v.partial(
  v.object({
    org_id: OrganisationIdSchema,
    server_id: ServerIdSchema,
    email: v.pipe(v.string(), v.email()),
    autoalert: v.boolean(),
    authkey: v.pipe(
      v.nullable(v.pipe(v.string(), v.codePoints(40))),
      v.description(
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      ),
      v.metadata({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] }),
    ),
    invited_by: UserIdSchema,
    gpgkey: v.nullable(v.string()),
    certif_public: v.nullable(v.string()),
    nids_sid: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
      v.metadata({ examples: ['4000000'] }),
    ),
    termsaccepted: v.boolean(),
    newsread: TimestampSchema,
    role_id: RoleIdSchema,
    change_pw: v.pipe(v.picklist(['0', '1']), v.description('Password change required.')),
    contactalert: v.boolean(),
    disabled: v.boolean(),
    expiration: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    current_login: TimestampSchema,
    last_login: TimestampSchema,
    force_logout: v.boolean(),
    date_created: TimestampSchema,
    date_modified: TimestampSchema,
  }),
)

export type UserNoIdSchema = v.InferOutput<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = v.intersect([
  UserNoIdSchema,
  v.partial(v.object({ events: v.number(), attributes: v.number() })),
])

export type ExtendedTaxonomyEntrySchema = v.InferOutput<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = v.partial(
  v.object({
    widget: v.pipe(v.string(), v.metadata({ examples: ['MispStatusWidget'] })),
    position: v.partial(
      v.object({
        x: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['0'] })),
        y: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['0'] })),
        width: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['2'] })),
        height: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['2'] })),
      }),
    ),
  }),
)

export type DashboardUserSettingSchema = v.InferOutput<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      [
        {
          AND: [
            { NOT: [{ 'EventTag.name': ['%osint%'] }] },
            { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
          ],
        },
      ],
    ],
  }),
)

export type PublishAlertFilterUserSettingSchema = v.InferOutput<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = v.boolean()

export type DashboardAccessUserSettingSchema = v.InferOutput<
  typeof DashboardAccessUserSettingSchema
>

export const HomepageUserSettingSchema = v.partial(
  v.object({ path: v.pipe(v.string(), v.metadata({ examples: ['/events/index'] })) }),
)

export type HomepageUserSettingSchema = v.InferOutput<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({
    examples: [
      [
        {
          AND: [
            { NOT: [{ 'EventTag.name': ['%osint%'] }] },
            { OR: [{ 'Tag.name': ['tlp:green', 'tlp:amber', 'tlp:red', '%privint%'] }] },
          ],
        },
      ],
    ],
  }),
)

export type DefaultRestSearchParametersUserSettingSchema = v.InferOutput<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = v.pipe(
  v.object({}),
  v.metadata({ examples: [[{ "false-positive:risk='medium'": 99 }]] }),
)

export type TagNumericalValueOverrideUserSettingSchema = v.InferOutput<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = v.array(
  v.pipe(v.string(), v.metadata({ examples: ['clusters'] })),
)

export type EventIndexHideColumnsUserSettingSchema = v.InferOutput<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type UserSettingIdSchema = v.InferOutput<typeof UserSettingIdSchema>

export const UserSettingNameSchema = v.picklist([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingNameSchema = v.InferOutput<typeof UserSettingNameSchema>

export const UserSettingSchema = v.partial(
  v.object({
    id: UserSettingIdSchema,
    setting: UserSettingNameSchema,
    value: v.union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
    user_id: UserIdSchema,
    timestamp: TimestampSchema,
  }),
)

export type UserSettingSchema = v.InferOutput<typeof UserSettingSchema>

export const ViewUserSettingsSchema = v.partial(
  v.object({
    publish_alert_filter: PublishAlertFilterUserSettingSchema,
    dashboard_access: DashboardAccessUserSettingSchema,
    dashboard: v.array(DashboardUserSettingSchema),
    homepage: HomepageUserSettingSchema,
    default_restsearch_parameters: DefaultRestSearchParametersUserSettingSchema,
    tag_numerical_value_override: TagNumericalValueOverrideUserSettingSchema,
    event_index_hide_columns: EventIndexHideColumnsUserSettingSchema,
  }),
)

export type ViewUserSettingsSchema = v.InferOutput<typeof ViewUserSettingsSchema>

export const UserSchema = v.intersect([v.partial(v.object({ id: UserIdSchema })), UserNoIdSchema])

export type UserSchema = v.InferOutput<typeof UserSchema>

export const RoleNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['ORGNAME'] }),
)

export type RoleNameSchema = v.InferOutput<typeof RoleNameSchema>

export const RoleSchema = v.partial(
  v.object({
    id: RoleIdSchema,
    name: RoleNameSchema,
    perm_add: v.boolean(),
    perm_modify: v.boolean(),
    perm_modify_org: v.boolean(),
    perm_publish: v.boolean(),
    perm_delegate: v.boolean(),
    perm_sync: v.boolean(),
    perm_admin: v.boolean(),
    perm_audit: v.boolean(),
    perm_auth: v.boolean(),
    perm_site_admin: v.boolean(),
    perm_regexp_access: v.boolean(),
    perm_tagger: v.boolean(),
    perm_template: v.boolean(),
    perm_sharing_group: v.boolean(),
    perm_tag_editor: v.boolean(),
    perm_sighting: v.boolean(),
    perm_object_template: v.boolean(),
    perm_publish_zmq: v.boolean(),
    perm_publish_kafka: v.boolean(),
    perm_decaying: v.boolean(),
    perm_galaxy_editor: v.boolean(),
    default_role: v.boolean(),
    memory_limit: v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))),
    max_execution_time: v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/))),
    restricted_to_site_admin: v.boolean(),
    enforce_rate_limit: v.boolean(),
    rate_limit_count: v.pipe(v.string(), v.regex(/^\d+$/)),
    permission: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['3'] })),
    permission_description: v.pipe(v.string(), v.metadata({ examples: ['publish'] })),
  }),
)

export type RoleSchema = v.InferOutput<typeof RoleSchema>

export const ExtendedUserSchema = v.intersect([
  UserSchema,
  v.partial(v.object({ User: UserSchema, Role: RoleSchema, UserSetting: ViewUserSettingsSchema })),
])

export type ExtendedUserSchema = v.InferOutput<typeof ExtendedUserSchema>

export const UserListItemSchema = v.partial(
  v.object({
    User: UserSchema,
    Role: RoleSchema,
    Organisation: v.partial(v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema })),
  }),
)

export type UserListItemSchema = v.InferOutput<typeof UserListItemSchema>

export const UserListSchema = v.array(UserListItemSchema)

export type UserListSchema = v.InferOutput<typeof UserListSchema>

export const OrganisationListItemSchema = v.partial(v.object({ Organisation: OrganisationSchema }))

export type OrganisationListItemSchema = v.InferOutput<typeof OrganisationListItemSchema>

export const OrganisationListSchema = v.array(OrganisationListItemSchema)

export type OrganisationListSchema = v.InferOutput<typeof OrganisationListSchema>

export const ServerNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Phishing Server'] }),
)

export type ServerNameSchema = v.InferOutput<typeof ServerNameSchema>

export const AuthKeyRawSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(40)),
  v.metadata({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] }),
)

export type AuthKeyRawSchema = v.InferOutput<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = v.partial(
  v.object({
    name: ServerNameSchema,
    url: v.pipe(v.string(), v.metadata({ examples: ['https://misppriv.circl.lu'] })),
    authkey: AuthKeyRawSchema,
    org_id: OrganisationIdSchema,
    push: v.boolean(),
    pull: v.boolean(),
    push_sightings: v.boolean(),
    push_galaxy_clusters: v.boolean(),
    pull_galaxy_clusters: v.boolean(),
    lastpulledid: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['12345'] }),
    ),
    lastpushedid: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['12345'] }),
    ),
    organization: v.nullable(v.string()),
    remote_org_id: OrganisationIdSchema,
    publish_without_email: v.boolean(),
    unpublish_event: v.boolean(),
    self_signed: v.boolean(),
    pull_rules: v.pipe(
      v.string(),
      v.description('Stringified JSON rules for pulling events from this server.'),
      v.metadata({
        examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
      }),
    ),
    push_rules: v.pipe(
      v.string(),
      v.description('Stringified JSON rules for pushing events from this server.'),
      v.metadata({ examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'] }),
    ),
    cert_file: v.pipe(v.nullable(v.string()), v.description('Base64 encoded certificate')),
    client_cert_file: v.pipe(
      v.nullable(v.string()),
      v.description('Base64 encoded client certificate'),
    ),
    internal: v.boolean(),
    skip_proxy: v.boolean(),
    caching_enabled: v.boolean(),
    priority: v.pipe(
      v.nullable(v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10))),
      v.metadata({ examples: ['1'] }),
    ),
    cache_timestamp: v.boolean(),
  }),
)

export type ServerNoIdSchema = v.InferOutput<typeof ServerNoIdSchema>

export const ServerSchema = v.intersect([
  v.partial(v.object({ id: ServerIdSchema })),
  ServerNoIdSchema,
])

export type ServerSchema = v.InferOutput<typeof ServerSchema>

export const ServerListItemSchema = v.partial(
  v.object({
    Server: ServerSchema,
    Organisation: OrganisationSchema,
    RemoteOrg: OrganisationSchema,
    User: v.array(UserSchema),
  }),
)

export type ServerListItemSchema = v.InferOutput<typeof ServerListItemSchema>

export const ServerListSchema = v.array(ServerListItemSchema)

export type ServerListSchema = v.InferOutput<typeof ServerListSchema>

export const PhpServerSettingSchema = v.partial(
  v.object({
    explanation: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
        ],
      }),
    ),
    recommended: v.union([
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [300] })),
      v.string(),
    ]),
    unit: v.pipe(v.string(), v.metadata({ examples: ['seconds'] })),
    value: v.union([
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.metadata({ examples: [300] }),
      ),
      v.string(),
    ]),
  }),
)

export type PhpServerSettingSchema = v.InferOutput<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = v.partial(
  v.object({
    version: v.pipe(v.string(), v.metadata({ examples: ['1.2.0.11'] })),
    expected: v.pipe(v.string(), v.metadata({ examples: ['>1.2.0.9'] })),
    status: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
      ),
      v.metadata({ examples: [1] }),
    ),
  }),
)

export type ServerPackageVersionSchema = v.InferOutput<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = v.partial(
  v.object({
    used: v.pipe(v.string(), v.metadata({ examples: ['207.63MB'] })),
    reclaimable: v.pipe(v.string(), v.metadata({ examples: ['5MB'] })),
    table: v.pipe(v.string(), v.metadata({ examples: ['attributes'] })),
  }),
)

export type DatabaseTableDiagnosticsSchema = v.InferOutput<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = v.partial(
  v.object({
    level: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
    value: v.union([v.string(), v.boolean(), v.number()]),
    errorMessage: v.pipe(
      v.nullable(v.string()),
      v.metadata({
        examples: [
          'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
        ],
      }),
    ),
    test: v.nullable(
      v.union([v.pipe(v.string(), v.metadata({ examples: ['testBaseURL'] })), v.boolean()]),
    ),
    type: v.pipe(
      v.picklist(['string', 'boolean', 'numeric']),
      v.metadata({ examples: ['string'] }),
    ),
    null: v.nullable(v.boolean()),
    subGroup: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['Enrichment'] })),
    cli_only: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [1] })),
    redacted: v.nullable(v.boolean()),
    optionsSource: v.nullable(v.object({})),
    afterHook: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['cleanCacheFiles'] })),
    error: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [1] })),
    tab: v.pipe(v.string(), v.metadata({ examples: ['MISP'] })),
    setting: v.pipe(v.string(), v.metadata({ examples: ['MISP.baseurl'] })),
    options: v.nullable(
      v.union([v.object({}), v.string(), v.array(v.string()), v.array(v.object({}))]),
    ),
  }),
)

export type MispSettingSchema = v.InferOutput<typeof MispSettingSchema>

export const WorkerSchema = v.partial(
  v.object({
    pid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1233] })),
    user: v.pipe(v.string(), v.metadata({ examples: ['www-data'] })),
    alive: v.boolean(),
    correct_user: v.boolean(),
    ok: v.boolean(),
  }),
)

export type WorkerSchema = v.InferOutput<typeof WorkerSchema>

export const WorkersStatusSchema = v.partial(
  v.object({
    ok: v.boolean(),
    workers: v.array(WorkerSchema),
    jobCount: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.metadata({ examples: [0] })),
  }),
)

export type WorkersStatusSchema = v.InferOutput<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = v.partial(
  v.object({
    input: v.pipe(
      v.string(),
      v.metadata({
        examples: ['cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1'],
      }),
    ),
    output: v.array(
      v.pipe(v.string(), v.metadata({ examples: ['Updated 1 path from the index'] })),
    ),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
  }),
)

export type UpdateServerResultItemSchema = v.InferOutput<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type WarninglistIdSchema = v.InferOutput<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1234'] })),
    value: v.pipe(v.string(), v.metadata({ examples: ['10.128.0.0/24'] })),
    warninglist_id: WarninglistIdSchema,
  }),
)

export type WarninglistEntrySchema = v.InferOutput<typeof WarninglistEntrySchema>

export const WarninglistSchema = v.partial(
  v.object({
    id: WarninglistIdSchema,
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['List of known domains to know external IP'] }),
    ),
    type: v.pipe(
      v.picklist(['cidr', 'hostname', 'substring', 'string', 'regex']),
      v.metadata({ examples: ['cidr'] }),
    ),
    description: v.string(),
    version: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['10'] })),
    enabled: v.boolean(),
    warninglist_entry_count: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['1234'] }),
    ),
    valid_attributes: v.pipe(
      v.string(),
      v.description('List of comma separated warninglist types.'),
      v.metadata({ examples: ['domain, hostname, domain|ip, uri, url'] }),
    ),
    WarninglistEntry: v.array(WarninglistEntrySchema),
  }),
)

export type WarninglistSchema = v.InferOutput<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = v.union([
  WarninglistIdSchema,
  v.array(WarninglistIdSchema),
])

export type WarninglistsIdFilterSchema = v.InferOutput<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = v.union([
  v.pipe(v.string(), v.metadata({ examples: ['%search term%'] })),
  v.array(v.pipe(v.string(), v.metadata({ examples: ['%search term%'] }))),
])

export type WarninglistsNameFilterSchema = v.InferOutput<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['3'] }),
)

export type NoticelistIdSchema = v.InferOutput<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['1234'] })),
    noticelist_id: NoticelistIdSchema,
    data: v.partial(
      v.object({
        scope: v.array(v.pipe(v.string(), v.metadata({ examples: ['attribute'] }))),
        field: v.array(v.pipe(v.string(), v.metadata({ examples: ['category'] }))),
        value: v.array(v.pipe(v.string(), v.metadata({ examples: ['Person'] }))),
        tags: v.array(TagNameSchema),
        message: v.partial(
          v.object({
            en: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
  }),
)

export type NoticelistEntrySchema = v.InferOutput<typeof NoticelistEntrySchema>

export const NoticelistSchema = v.partial(
  v.object({
    id: NoticelistIdSchema,
    name: v.pipe(
      v.string(),
      v.metadata({ examples: ['List of known domains to know external IP'] }),
    ),
    type: v.pipe(
      v.picklist(['cidr', 'hostname', 'substring', 'string', 'regex']),
      v.metadata({ examples: ['cidr'] }),
    ),
    description: v.string(),
    version: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['10'] })),
    enabled: v.boolean(),
    warninglist_entry_count: v.pipe(
      v.pipe(v.string(), v.regex(/^\d+$/)),
      v.metadata({ examples: ['1234'] }),
    ),
    valid_attributes: v.pipe(
      v.string(),
      v.description('List of comma separated warninglist types.'),
      v.metadata({ examples: ['domain, hostname, domain|ip, uri, url'] }),
    ),
    NoticelistEntry: v.array(NoticelistEntrySchema),
  }),
)

export type NoticelistSchema = v.InferOutput<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupServerIdSchema = v.InferOutput<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupOrganisationIdSchema = v.InferOutput<
  typeof SharingGroupOrganisationIdSchema
>

export const SharingGroupNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ examples: ['Banking Sharing Group'] }),
)

export type SharingGroupNameSchema = v.InferOutput<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(65535)),
  v.metadata({ examples: ['Banking Institutions of X Sharing Group'] }),
)

export type SharingGroupDescriptionSchema = v.InferOutput<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = v.pipe(v.string(), v.maxCodePoints(65535))

export type SharingGroupReleasabilitySchema = v.InferOutput<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = v.pipe(
  v.nullable(v.pipe(v.string(), v.regex(/^\d+$|^$/), v.maxCodePoints(10))),
  v.metadata({ examples: ['1'] }),
)

export type SharingGroupBlueprintIdSchema = v.InferOutput<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = v.partial(
  v.object({
    uuid: UUIDSchema,
    name: SharingGroupNameSchema,
    description: SharingGroupDescriptionSchema,
    releasability: SharingGroupReleasabilitySchema,
    local: v.boolean(),
    active: v.boolean(),
    org_count: v.pipe(v.pipe(v.string(), v.regex(/^\d+$/)), v.metadata({ examples: ['6'] })),
  }),
)

export type SlimSharingGroupNoIdSchema = v.InferOutput<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = v.intersect([
  v.partial(v.object({ id: SharingGroupIdSchema })),
  SlimSharingGroupNoIdSchema,
])

export type SlimSharingGroupSchema = v.InferOutput<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = v.intersect([
  SlimSharingGroupNoIdSchema,
  v.partial(
    v.object({
      organisation_uuid: UUIDSchema,
      org_id: OrganisationIdSchema,
      sync_user_id: UserIdSchema,
      created: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modified: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      roaming: v.boolean(),
    }),
  ),
])

export type SharingGroupNoIdSchema = v.InferOutput<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = v.intersect([
  v.partial(v.object({ id: SharingGroupIdSchema })),
  SharingGroupNoIdSchema,
])

export type SharingGroupSchema = v.InferOutput<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = v.partial(
  v.object({
    id: SharingGroupOrganisationIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    org_id: OrganisationIdSchema,
    extend: v.boolean(),
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
    ),
  }),
)

export type SharingGroupOrganisationSchema = v.InferOutput<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = v.partial(
  v.object({
    all_orgs: v.boolean(),
    server_id: ServerIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    Server: v.partial(v.object({ id: ServerIdSchema, name: ServerNameSchema })),
  }),
)

export type SharingGroupServerSchema = v.InferOutput<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = v.partial(
  v.object({
    SharingGroup: SlimSharingGroupSchema,
    Organisation: v.partial(
      v.object({ id: OrganisationIdSchema, name: OrganisationNameSchema, uuid: UUIDSchema }),
    ),
    SharingGroupOrg: v.array(SharingGroupOrganisationSchema),
    SharingGroupServer: v.array(SharingGroupServerSchema),
    editable: v.boolean(),
    deletable: v.boolean(),
  }),
)

export type SharingGroupListItemSchema = v.InferOutput<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = v.partial(
  v.object({
    name: v.string(),
    rules: v.pipe(
      v.string(),
      v.description(
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      ),
      v.metadata({
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  }),
)

export type SharingGroupBlueprintEditSchema = v.InferOutput<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = v.partial(
  v.object({
    SharingGroupBlueprint: v.intersect([
      SharingGroupBlueprintEditSchema,
      v.partial(v.object({ sharing_group_id: SharingGroupIntIdSchema })),
    ]),
  }),
)

export type SharingGroupBlueprintAddSchema = v.InferOutput<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = v.partial(
  v.object({
    id: SharingGroupBlueprintIdSchema,
    uuid: UUIDSchema,
    name: v.string(),
    timestamp: TimestampSchema,
    user_id: UserIdSchema,
    org_id: OrganisationIdSchema,
    sharing_group_id: SharingGroupIdSchema,
    rules: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
        ],
      }),
    ),
  }),
)

export type FullSharingGroupBlueprintSchema = v.InferOutput<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = v.picklist([
  'accept',
  'accept_delegation',
  'acceptRegistrations',
  'add',
  'admin_email',
  'attachTags',
  'auth',
  'auth_fail',
  'blocklisted',
  'captureRelations',
  'change_pw',
  'delete',
  'disable',
  'discard',
  'discardRegistrations',
  'edit',
  'email',
  'enable',
  'enrichment',
  'error',
  'export',
  'fetchEvent',
  'file_upload',
  'galaxy',
  'include_formula',
  'login',
  'login_fail',
  'logout',
  'merge',
  'pruneUpdateLogs',
  'publish',
  'publish_sightings',
  'publish alert',
  'pull',
  'purge_events',
  'push',
  'registration',
  'registration_error',
  'remove_dead_workers',
  'request',
  'request_delegation',
  'reset_auth_key',
  'send_mail',
  'security',
  'serverSettingsEdit',
  'tag',
  'undelete',
  'update',
  'update_database',
  'update_db_worker',
  'upgrade_24',
  'upload_sample',
  'version_warning',
  'warning',
  'wipe_default',
])

export type LogActionTypeSchema = v.InferOutput<typeof LogActionTypeSchema>

export const LogIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type LogIdSchema = v.InferOutput<typeof LogIdSchema>

export const LogTitleSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Attribute (448272) from Event (1): Other/text foo'] }),
)

export type LogTitleSchema = v.InferOutput<typeof LogTitleSchema>

export const LogChangeSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['name () => (ORGNAME)'] }),
)

export type LogChangeSchema = v.InferOutput<typeof LogChangeSchema>

export const LogDescriptionSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'] }),
)

export type LogDescriptionSchema = v.InferOutput<typeof LogDescriptionSchema>

export const ModelNameSchema = v.picklist([
  'AdminSetting',
  'Allowedlist',
  'AttachmentScan',
  'Attribute',
  'AttributeTag',
  'AuditLog',
  'AuthKey',
  'Bruteforce',
  'Cerebrate',
  'Community',
  'CorrelationExclusion',
  'Correlation',
  'Dashboard',
  'DecayingModelMapping',
  'DecayingModel',
  'EventBlocklist',
  'EventDelegation',
  'EventGraph',
  'EventLock',
  'Event',
  'EventReport',
  'EventTag',
  'FavouriteTag',
  'Feed',
  'FuzzyCorrelateSsdeep',
  'GalaxyClusterBlocklist',
  'GalaxyCluster',
  'GalaxyClusterRelation',
  'GalaxyClusterRelationTag',
  'GalaxyElement',
  'Galaxy',
  'Inbox',
  'Job',
  'Log',
  'MispObject',
  'Module',
  'News',
  'NoticelistEntry',
  'Noticelist',
  'NotificationLog',
  'ObjectReference',
  'ObjectRelationship',
  'ObjectTemplateElement',
  'ObjectTemplate',
  'Organisation',
  'OrgBlocklist',
  'Post',
  'Regexp',
  'RestClientHistory',
  'Role',
  'Server',
  'ShadowAttribute',
  'SharingGroupOrg',
  'SharingGroup',
  'SharingGroupServer',
  'SightingdbOrg',
  'Sightingdb',
  'Sighting',
  'TagCollection',
  'TagCollectionTag',
  'Tag',
  'Task',
  'TaxonomyEntry',
  'Taxonomy',
  'TaxonomyPredicate',
  'TemplateElementAttribute',
  'TemplateElementFile',
  'TemplateElement',
  'TemplateElementText',
  'Template',
  'TemplateTag',
  'Thread',
  'ThreatLevel',
  'User',
  'UserSetting',
  'WarninglistEntry',
  'Warninglist',
  'WarninglistType',
])

export type ModelNameSchema = v.InferOutput<typeof ModelNameSchema>

export const ModelIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type ModelIdSchema = v.InferOutput<typeof ModelIdSchema>

export const LogSchema = v.partial(
  v.object({
    id: LogIdSchema,
    title: LogTitleSchema,
    created: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    model: ModelNameSchema,
    model_id: ModelIdSchema,
    action: LogActionTypeSchema,
    user_id: UserIdSchema,
    change: LogChangeSchema,
    email: v.pipe(v.string(), v.email()),
    org: OrganisationNameSchema,
    description: LogDescriptionSchema,
    ip: v.pipe(v.string(), v.metadata({ examples: ['10.0.0.10'] })),
  }),
)

export type LogSchema = v.InferOutput<typeof LogSchema>

export const EnrichModulesListSchema = v.partial(
  v.strictObject({
    reversedns: v.boolean(),
    sigma_syntax_validator: v.boolean(),
    ods_enrich: v.boolean(),
    recordedfuture: v.boolean(),
    eupi: v.boolean(),
    docx_enrich: v.boolean(),
    passivetotal: v.boolean(),
    abuseipdb: v.boolean(),
    ransomcoindb: v.boolean(),
    domaintools: v.boolean(),
    crowdstrike_falcon: v.boolean(),
    google_safe_browsing: v.boolean(),
    geoip_country: v.boolean(),
    joesandbox_query: v.boolean(),
    crowdsec: v.boolean(),
    geoip_asn: v.boolean(),
    rbl: v.boolean(),
    yeti: v.boolean(),
    ocr_enrich: v.boolean(),
    onyphe: v.boolean(),
    odt_enrich: v.boolean(),
    socialscan: v.boolean(),
    sophoslabs_intelix: v.boolean(),
    mmdb_lookup: v.boolean(),
    vmray_submit: v.boolean(),
    trustar_enrich: v.boolean(),
    ipinfo: v.boolean(),
    backscatter_io: v.boolean(),
    ipasn: v.boolean(),
    urlscan: v.boolean(),
    threatcrowd: v.boolean(),
    html_to_markdown: v.boolean(),
    yara_query: v.boolean(),
    sigma_queries: v.boolean(),
    xforceexchange: v.boolean(),
    whois: v.boolean(),
    pdf_enrich: v.boolean(),
    threatfox: v.boolean(),
    clamav: v.boolean(),
    vmware_nsx: v.boolean(),
    'sigmf-expand': v.boolean(),
    urlhaus: v.boolean(),
    stix2_pattern_syntax_validator: v.boolean(),
    censys_enrich: v.boolean(),
    variotdbs: v.boolean(),
    joesandbox_submit: v.boolean(),
    virustotal_public: v.boolean(),
    macaddress_io: v.boolean(),
    mcafee_insights_enrich: v.boolean(),
    countrycode: v.boolean(),
    shodan: v.boolean(),
    dnsdb_query: v.boolean(),
    greynoise: v.boolean(),
    xlsx_enrich: v.boolean(),
    lastline_submit: v.boolean(),
    assemblyline_submit: v.boolean(),
    hashlookup: v.boolean(),
    apivoid: v.boolean(),
    lastline_query: v.boolean(),
    eql: v.boolean(),
    cuckoo_submit: v.boolean(),
    hyasinsight: v.boolean(),
    assemblyline_query: v.boolean(),
    circl_passivedns: v.boolean(),
    securitytrails: v.boolean(),
    hashdd: v.boolean(),
    geoip_city: v.boolean(),
    qrcode: v.boolean(),
    sourcecache: v.boolean(),
    threatminer: v.boolean(),
    cytomic_orion: v.boolean(),
    iprep: v.boolean(),
    qintel_qsentry: v.boolean(),
    wiki: v.boolean(),
    cve: v.boolean(),
    btc_scam_check: v.boolean(),
    whoisfreaks: v.boolean(),
    google_search: v.boolean(),
    malwarebazaar: v.boolean(),
    intel471: v.boolean(),
    btc_steroids: v.boolean(),
    mwdb: v.boolean(),
    dbl_spamhaus: v.boolean(),
    onyphe_full: v.boolean(),
    ipqs_fraud_and_risk_scoring: v.boolean(),
    farsight_passivedns: v.boolean(),
    cve_advanced: v.boolean(),
    cpe: v.boolean(),
    'passive-ssh': v.boolean(),
    vulners: v.boolean(),
    yara_syntax_validator: v.boolean(),
    jinja_template_rendering: v.boolean(),
    virustotal: v.boolean(),
    macvendors: v.boolean(),
    vulndb: v.boolean(),
    circl_passivessl: v.boolean(),
    dns: v.boolean(),
    otx: v.boolean(),
    bgpranking: v.boolean(),
    extract_url_components: v.boolean(),
    'intelmq_eventdb.experimental': v.boolean(),
    apiosintds: v.boolean(),
    pptx_enrich: v.boolean(),
    hibp: v.boolean(),
  }),
)

export type EnrichModulesListSchema = v.InferOutput<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/)),
  v.metadata({ examples: ['1581984000000000'] }),
)

export type MicroTimestampSchema = v.InferOutput<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
  ),
)

export type ExtendingRestSearchFlagSchema = v.InferOutput<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = v.pipe(
  v.boolean(),
  v.description(
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
  ),
)

export type ExtendedRestSearchFlagSchema = v.InferOutput<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = v.optional(v.union([v.literal(0), v.literal(1)]), 0)

export type LocalSchema = v.InferOutput<typeof LocalSchema>

export const IsReadOnlySchema = v.boolean()

export type IsReadOnlySchema = v.InferOutput<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = v.pipe(
  v.nullable(v.string()),
  v.description('Field to be used to sort the result'),
  v.metadata({ examples: ['timestamp'] }),
)

export type SortSearchFieldSchema = v.InferOutput<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = v.pipe(
  v.optional(v.nullable(v.picklist(['asc', 'desc'])), 'asc'),
  v.description('Sort direction of the result'),
)

export type DirectionSearchFieldSchema = v.InferOutput<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = v.pipe(
  v.pipe(v.array(DateRestSearchFilterSchema), v.length(2)),
  v.description('Interval described by two dates'),
)

export type DateIntervalRestSearchFilterSchema = v.InferOutput<
  typeof DateIntervalRestSearchFilterSchema
>

export const ExcludeLocalTagsRestSearchFilterSchema = v.pipe(
  v.nullable(v.boolean()),
  v.description('Exclude local tags from the export'),
)

export type ExcludeLocalTagsRestSearchFilterSchema = v.InferOutput<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilterSchema = v.InferOutput<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = v.pipe(
  v.picklist([
    'json',
    'xml',
    'csv',
    'text',
    'stix',
    'stix2',
    'stix-json',
    'attack',
    'attack-sightings',
    'cache',
    'count',
    'hashes',
    'netfilter',
    'opendata',
    'openioc',
    'rpz',
    'snort',
    'suricata',
    'yara',
    'yara-json',
  ]),
  v.description('Format of the response payload'),
)

export type EventsRestSearchReturnFormatSchema = v.InferOutput<
  typeof EventsRestSearchReturnFormatSchema
>

export const AuthKeyIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type AuthKeyIdSchema = v.InferOutput<typeof AuthKeyIdSchema>

export const AuthKeySchema = v.partial(
  v.object({
    id: AuthKeyIdSchema,
    uuid: UUIDSchema,
    authkey_start: v.pipe(v.string(), v.maxCodePoints(4)),
    authkey_end: v.pipe(v.string(), v.maxCodePoints(4)),
    created: TimestampSchema,
    expiration: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: ['1970-01-01 00:00:00'] }),
    ),
    read_only: IsReadOnlySchema,
    user_id: UserIdSchema,
    comment: v.string(),
    allowed_ips: v.nullable(
      v.array(
        v.pipe(v.string(), v.description('IP address'), v.metadata({ examples: ['127.0.0.1'] })),
      ),
    ),
    last_used: NullableTimestampSchema,
  }),
)

export type AuthKeySchema = v.InferOutput<typeof AuthKeySchema>

export const ApiErrorSchema = v.object({
  name: v.string(),
  message: v.string(),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes'] })),
})

export type ApiErrorSchema = v.InferOutput<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = v.object({
  name: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  ),
  message: v.pipe(
    v.string(),
    v.metadata({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  ),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes'] })),
})

export type UnauthorizedApiErrorSchema = v.InferOutput<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
  message: v.pipe(v.string(), v.metadata({ examples: ['Invalid attribute'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['/attributes/1234'] })),
})

export type NotFoundApiErrorSchema = v.InferOutput<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = v.object({
  name: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
  message: v.pipe(v.string(), v.metadata({ examples: ['Invalid user'] })),
  url: v.pipe(v.string(), v.metadata({ examples: ['/users/totp_delete/1'] })),
})

export type NotFoundUserTotpDeleteErrorSchema = v.InferOutput<
  typeof NotFoundUserTotpDeleteErrorSchema
>

export const CollectionIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type CollectionIdSchema = v.InferOutput<typeof CollectionIdSchema>

export const CollectionElementIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d+$/), v.maxCodePoints(10)),
  v.metadata({ examples: ['12345'] }),
)

export type CollectionElementIdSchema = v.InferOutput<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = v.picklist([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionTypeSchema = v.InferOutput<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(16777215)),
  v.metadata({ examples: ['This is a dummy description, for a collection about Aiur.'] }),
)

export type CollectionDescriptionSchema = v.InferOutput<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = v.partial(
  v.object({
    type: CollectionTypeSchema,
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(191)),
      v.metadata({ examples: ['APT Campaign Collection'] }),
    ),
    description: CollectionDescriptionSchema,
    distribution: DistributionLevelIdSchema,
    sharing_group_id: SharingGroupIdSchema,
  }),
)

export type BaseCollectionSchema = v.InferOutput<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = v.intersect([
  v.partial(
    v.object({
      id: CollectionIdSchema,
      org_id: OrganisationIdSchema,
      orgc_id: OrganisationIdSchema,
      uuid: UUIDSchema,
      created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      user_id: UserIdSchema,
    }),
  ),
  BaseCollectionSchema,
])

export type CollectionAddEditSchema = v.InferOutput<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = v.intersect([
  v.partial(
    v.object({
      id: CollectionIdSchema,
      org_id: OrganisationIdSchema,
      orgc_id: OrganisationIdSchema,
      uuid: UUIDSchema,
      created: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      modified: v.pipe(v.string(), v.metadata({ examples: ['2024-03-19 11:10:24'] })),
      Org: EventOrganisationSchema,
      Orgc: EventOrganisationSchema,
    }),
  ),
  BaseCollectionSchema,
])

export type CollectionFullNoElementsSchema = v.InferOutput<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(16777215)),
  v.metadata({ examples: ['This is a dummy description, for a collection element.'] }),
)

export type CollectionElementDescriptionSchema = v.InferOutput<
  typeof CollectionElementDescriptionSchema
>

export const CollectionElementSchema = v.partial(
  v.object({
    id: CollectionElementIdSchema,
    uuid: UUIDSchema,
    collection_id: CollectionIdSchema,
    element_uuid: UUIDSchema,
    element_type: v.picklist(['Event', 'GalaxyCluster']),
    description: CollectionElementDescriptionSchema,
  }),
)

export type CollectionElementSchema = v.InferOutput<typeof CollectionElementSchema>

export const CollectionElementListSchema = v.array(CollectionElementSchema)

export type CollectionElementListSchema = v.InferOutput<typeof CollectionElementListSchema>

export const CollectionFullSchema = v.intersect([
  v.partial(v.object({ CollectionElement: CollectionElementListSchema })),
  CollectionFullNoElementsSchema,
])

export type CollectionFullSchema = v.InferOutput<typeof CollectionFullSchema>
