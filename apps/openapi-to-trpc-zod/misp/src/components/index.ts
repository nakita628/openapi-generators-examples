import * as z from 'zod'

export const AnalystDataIDSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AnalystDataIDSchema = z.infer<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = z.enum(['Note', 'Opinion', 'Relationship'])

export type AnalystDataTypeSchema = z.infer<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = z.enum([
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

export type AnalystObjectTypeSchema = z.infer<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = z.string().meta({ examples: ['john.doe@admin.test'] })

export type AnalystDataAuthorsSchema = z.infer<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = z.string().meta({ examples: ['Provide more context'] })

export type AnalystNoteNoteSchema = z.infer<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = z
  .string()
  .meta({ description: 'RFC5646 Language code', examples: ['fr-BE'] })

export type AnalystNoteLanguageSchema = z.infer<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = z
  .int32()
  .min(0)
  .max(100)
  .meta({
    description:
      'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
    examples: [70],
  })

export type AnalystNoteOpinionSchema = z.infer<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = z.uuid().meta({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type UUIDSchema = z.infer<typeof UUIDSchema>

export const DistributionLevelIdSchema = z
  .enum(['0', '1', '2', '3', '4', '5'])
  .meta({
    description:
      'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
    examples: ['4'],
  })

export type DistributionLevelIdSchema = z.infer<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupIntIdSchema = z.infer<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = z.uuid().nullable()

export type SharingGroupUuidIdSchema = z.infer<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = z.xor([SharingGroupIntIdSchema, SharingGroupUuidIdSchema])

export type SharingGroupIdSchema = z.infer<typeof SharingGroupIdSchema>

export const IsLockedSchema = z.boolean()

export type IsLockedSchema = z.infer<typeof IsLockedSchema>

export const AnalystDataSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  object_uuid: UUIDSchema.exactOptional(),
  object_type: AnalystObjectTypeSchema.exactOptional(),
  authors: AnalystDataAuthorsSchema.exactOptional(),
  org_uuid: UUIDSchema.exactOptional(),
  orgc_uuid: UUIDSchema.exactOptional(),
  created: z
    .string()
    .meta({ examples: ['2024-03-19 11:10:24'] })
    .exactOptional(),
  modified: z
    .string()
    .meta({ examples: ['2024-03-19 11:10:24'] })
    .exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
})

export type AnalystDataSchema = z.infer<typeof AnalystDataSchema>

export const AnalystNoteSchema = z.intersection(
  z.object({
    note: AnalystNoteNoteSchema.exactOptional(),
    language: AnalystNoteLanguageSchema.exactOptional(),
    note_type_name: z.literal('Note').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystNoteSchema = z.infer<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = z.intersection(
  z.object({
    comment: AnalystNoteNoteSchema.exactOptional(),
    opinion: AnalystNoteOpinionSchema.exactOptional(),
    note_type_name: z.literal('Opinion').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystOpinionSchema = z.infer<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = z.intersection(
  z.object({
    related_object_uuid: UUIDSchema.exactOptional(),
    related_object_type: AnalystObjectTypeSchema.exactOptional(),
    relationship_type: z
      .string()
      .meta({ examples: ['related-to'] })
      .exactOptional(),
    note_type_name: z.literal('Relationship').exactOptional(),
  }),
  AnalystDataSchema,
)

export type AnalystRelationshipSchema = z.infer<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = z
  .object({
    Note: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    Opinion: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
    Relationship: z.record(z.string(), z.iso.datetime({ offset: true })).exactOptional(),
  })
  .meta({ description: 'Minimal Analyst Data (notes, opinions and relationships).' })

export type MinimalAnalystDataSchema = z.infer<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = z
  .array(z.object({}))
  .max(0)
  .meta({ description: 'Minimal Analyst Data' })

export type MinimalAnalystDataEmptySchema = z.infer<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AttributeIdSchema = z.infer<typeof AttributeIdSchema>

export const AttributeTypeSchema = z.enum([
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

export type AttributeTypeSchema = z.infer<typeof AttributeTypeSchema>

export const AttributeValueSchema = z
  .string()
  .max(131071)
  .meta({ examples: ['127.0.0.1'] })

export type AttributeValueSchema = z.infer<typeof AttributeValueSchema>

export const AttributeCategorySchema = z.enum([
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

export type AttributeCategorySchema = z.infer<typeof AttributeCategorySchema>

export const AttributeCommentSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['logged source ip'] })

export type AttributeCommentSchema = z.infer<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUIDSchema = z.infer<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = z
  .string()
  .meta({ description: 'base64 representation of the attachment' })

export type AttributeAttachmentSchema = z.infer<typeof AttributeAttachmentSchema>

export const EventIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventIdSchema = z.infer<typeof EventIdSchema>

export const ObjectIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ObjectIdSchema = z.infer<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['sensor'] })

export type NullableObjectRelationSchema = z.infer<typeof NullableObjectRelationSchema>

export const ToIDSSchema = z.boolean().default(true)

export type ToIDSSchema = z.infer<typeof ToIDSSchema>

export const NullableTimestampSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .nullable()
  .default('0')
  .meta({ examples: ['1617875568'] })

export type NullableTimestampSchema = z.infer<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = z.boolean().default(false)

export type SoftDeletedFlagSchema = z.infer<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = z.boolean().default(false)

export type DisableCorrelationFlagSchema = z.infer<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .nullable()
  .default(null)
  .meta({ examples: ['1581984000000000'] })

export type NullableMicroTimestampSchema = z.infer<typeof NullableMicroTimestampSchema>

export const TagIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TagIdSchema = z.infer<typeof TagIdSchema>

export const TagNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['tlp:white'] })

export type TagNameSchema = z.infer<typeof TagNameSchema>

export const TagColourSchema = z
  .string()
  .max(7)
  .meta({ examples: ['#ffffff'] })

export type TagColourSchema = z.infer<typeof TagColourSchema>

export const IsExportableSchema = z.boolean().default(true)

export type IsExportableSchema = z.infer<typeof IsExportableSchema>

export const OrganisationIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type OrganisationIdSchema = z.infer<typeof OrganisationIdSchema>

export const UserIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type UserIdSchema = z.infer<typeof UserIdSchema>

export const HideTagFlagSchema = z.boolean().default(false)

export type HideTagFlagSchema = z.infer<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = z
  .string()
  .regex(/^\d+$/)
  .nullable()
  .meta({ examples: ['12345'] })

export type TagNumericalValueSchema = z.infer<typeof TagNumericalValueSchema>

export const IsGalaxySchema = z.boolean().default(true)

export type IsGalaxySchema = z.infer<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = z.boolean().default(true)

export type IsCustomGalaxySchema = z.infer<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = z.int32().default(1)

export type IsInheritedSchema = z.infer<typeof IsInheritedSchema>

export const TagNoIdSchema = z.object({
  name: TagNameSchema.exactOptional(),
  colour: TagColourSchema.exactOptional(),
  exportable: IsExportableSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  hide_tag: HideTagFlagSchema.exactOptional(),
  numerical_value: TagNumericalValueSchema.exactOptional(),
  is_galaxy: IsGalaxySchema.exactOptional(),
  is_custom_galaxy: IsCustomGalaxySchema.exactOptional(),
  inherited: IsInheritedSchema.exactOptional(),
})

export type TagNoIdSchema = z.infer<typeof TagNoIdSchema>

export const TagSchema = z
  .intersection(z.object({ id: TagIdSchema.exactOptional() }), TagNoIdSchema)
  .meta({
    description:
      'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
  })

export type TagSchema = z.infer<typeof TagSchema>

export const GalaxyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyIdSchema = z.infer<typeof GalaxyIdSchema>

export const GalaxyNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Ransomware'] })

export type GalaxyNameSchema = z.infer<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ransomware'] })

export type GalaxyTypeSchema = z.infer<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Ransomware galaxy based on ...'] })

export type GalaxyDescriptionSchema = z.infer<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = z
  .string()
  .max(255)
  .meta({ examples: ['1'] })

export type GalaxyVersionSchema = z.infer<typeof GalaxyVersionSchema>

export const IconSchema = z
  .string()
  .max(255)
  .meta({ examples: ['globe'] })

export type IconSchema = z.infer<typeof IconSchema>

export const GalaxyNamespaceSchema = z
  .string()
  .max(255)
  .meta({ examples: ['misp'] })

export type GalaxyNamespaceSchema = z.infer<typeof GalaxyNamespaceSchema>

export const GalaxySchema = z.object({
  id: GalaxyIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  name: GalaxyNameSchema.exactOptional(),
  type: GalaxyTypeSchema.exactOptional(),
  description: GalaxyDescriptionSchema.exactOptional(),
  version: GalaxyVersionSchema.exactOptional(),
  icon: IconSchema.exactOptional(),
  namespace: GalaxyNamespaceSchema.exactOptional(),
  kill_chain_order: z
    .object({})
    .nullable()
    .meta({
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
    })
    .exactOptional(),
})

export type GalaxySchema = z.infer<typeof GalaxySchema>

export const AttributeNoIdSchema = z.object({
  event_id: EventIdSchema.exactOptional(),
  object_id: ObjectIdSchema.exactOptional(),
  object_relation: NullableObjectRelationSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  to_ids: ToIDSSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  comment: AttributeCommentSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
  first_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  last_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  Tag: z.array(TagSchema).exactOptional(),
  Galaxy: z.array(GalaxySchema).exactOptional(),
})

export type AttributeNoIdSchema = z.infer<typeof AttributeNoIdSchema>

export const AttributeSchema = z.intersection(
  z.object({ id: AttributeIdSchema.exactOptional() }),
  AttributeNoIdSchema,
)

export type AttributeSchema = z.infer<typeof AttributeSchema>

export const DecayingModelSchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .meta({ examples: ['12345'] })
    .exactOptional(),
  name: z
    .string()
    .max(255)
    .meta({ examples: ['Phishing model'] })
    .exactOptional(),
})

export type DecayingModelSchema = z.infer<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = z.object({
  lifetime: z
    .float32()
    .meta({ examples: [3] })
    .exactOptional(),
  decay_speed: z
    .float32()
    .meta({ examples: [2.3] })
    .exactOptional(),
  threshold: z
    .float32()
    .meta({ examples: [30] })
    .exactOptional(),
  default_base_score: z
    .float32()
    .meta({ examples: [80] })
    .exactOptional(),
  base_score_config: z
    .object({})
    .meta({
      examples: [
        {
          'estimative-language:confidence-in-analytic-judgment': 0.25,
          'estimative-language:likelihood-probability': 0.25,
          'phishing:psychological-acceptability': 0.25,
          'phishing:state': 0.2,
        },
      ],
    })
    .exactOptional(),
})

export type DecayingModelParametersSchema = z.infer<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = z
  .object({
    id: z
      .string()
      .regex(/^\d+$/)
      .max(10)
      .meta({ examples: ['12345'] })
      .exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    name: z
      .string()
      .max(255)
      .meta({ examples: ['Phishing model'] })
      .exactOptional(),
    description: z
      .string()
      .max(65535)
      .meta({ examples: ['Simple model to rapidly decay phishing website.'] })
      .exactOptional(),
    parameters: DecayingModelParametersSchema.exactOptional(),
    attribute_types: z.array(AttributeTypeSchema).exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    enabled: z.boolean().exactOptional(),
    all_orgs: z.boolean().exactOptional(),
    ref: z
      .array(z.string().meta({ examples: ['https://arxiv.org/abs/1902.03914'] }))
      .exactOptional(),
    formula: z.literal('Polynomial').exactOptional(),
    version: z
      .string()
      .meta({ examples: ['2'] })
      .exactOptional(),
    default: z.boolean().exactOptional(),
    isEditable: z.boolean().exactOptional(),
  })
  .meta({
    description:
      'Present if the `includeFullModel` flag was set to *true* in the rest search request',
  })

export type FullDecayingModelSchema = z.infer<typeof FullDecayingModelSchema>

export const DecayScoreSchema = z.object({
  score: z
    .float32()
    .meta({ examples: [10.5] })
    .exactOptional(),
  base_score: z
    .float32()
    .meta({ examples: [80] })
    .exactOptional(),
  decayed: z.boolean().exactOptional(),
  DecayingModel: z.xor([DecayingModelSchema, FullDecayingModelSchema]).exactOptional(),
})

export type DecayScoreSchema = z.infer<typeof DecayScoreSchema>

export const DecayScoreListSchema = z.array(DecayScoreSchema)

export type DecayScoreListSchema = z.infer<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = z.intersection(
  AttributeSchema,
  z.object({
    data: AttributeAttachmentSchema.exactOptional(),
    event_uuid: UUIDSchema.exactOptional(),
    decay_score: DecayScoreListSchema.exactOptional(),
  }),
)

export type ExtendedAttributeSchema = z.infer<typeof ExtendedAttributeSchema>

export const AttributeListSchema = z.array(AttributeSchema)

export type AttributeListSchema = z.infer<typeof AttributeListSchema>

export const EventInfoSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['logged source ip'] })

export type EventInfoSchema = z.infer<typeof EventInfoSchema>

export const PublishedFlagSchema = z.boolean().default(false)

export type PublishedFlagSchema = z.infer<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = z
  .enum(['0', '1', '2'])
  .meta({
    description:
      'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
  })

export type AnalysisLevelIdSchema = z.infer<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['321'] })

export type EventAttributeCountSchema = z.infer<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = z.boolean()

export type EventProposalEmailLockSchema = z.infer<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = z
  .enum(['1', '2', '3', '4'])
  .meta({
    description:
      'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
  })

export type ThreatLevelIdSchema = z.infer<typeof ThreatLevelIdSchema>

export const TimestampSchema = z
  .string()
  .regex(/^\d+$/)
  .default('0')
  .meta({ examples: ['1617875568'] })

export type TimestampSchema = z.infer<typeof TimestampSchema>

export const ExtendsUUIDSchema = z
  .string()
  .max(36)
  .nullable()
  .meta({ examples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type ExtendsUUIDSchema = z.infer<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = z.object({
  org_id: OrganisationIdSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  info: EventInfoSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  date: z
    .string()
    .meta({ examples: ['1991-01-15'] })
    .exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  analysis: AnalysisLevelIdSchema.exactOptional(),
  attribute_count: EventAttributeCountSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  proposal_email_lock: EventProposalEmailLockSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
  threat_level_id: ThreatLevelIdSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  sighting_timestamp: TimestampSchema.exactOptional(),
  disable_correlation: DisableCorrelationFlagSchema.exactOptional(),
  extends_uuid: ExtendsUUIDSchema.exactOptional(),
  event_creator_email: z.email().exactOptional(),
})

export type EventNoIdSchema = z.infer<typeof EventNoIdSchema>

export const EventSchema = z.intersection(
  z.object({ id: EventIdSchema.exactOptional() }),
  EventNoIdSchema,
)

export type EventSchema = z.infer<typeof EventSchema>

export const ObjectNameSchema = z
  .string()
  .max(131071)
  .meta({ examples: ['ail-leak'] })

export type ObjectNameSchema = z.infer<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = z.string()

export type ObjectMetaCategorySchema = z.infer<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = z.string()

export type ObjectDescriptionSchema = z.infer<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['1'] })

export type ObjectTemplateVersionSchema = z.infer<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = z.object({
  id: ObjectIdSchema.exactOptional(),
  name: ObjectNameSchema.exactOptional(),
  'meta-category': ObjectMetaCategorySchema.exactOptional(),
  description: ObjectDescriptionSchema.exactOptional(),
  template_uuid: UUIDSchema.exactOptional(),
  template_version: ObjectTemplateVersionSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  comment: z.string().exactOptional(),
  deleted: z.boolean().exactOptional(),
  first_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  last_seen: z
    .xor([NullableMicroTimestampSchema, z.iso.datetime({ offset: true })])
    .exactOptional(),
  Attribute: z.array(AttributeSchema).exactOptional(),
})

export type ObjectSchema = z.infer<typeof ObjectSchema>

export const TagListSchema = z.array(TagSchema)

export type TagListSchema = z.infer<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = z.intersection(
  ExtendedAttributeSchema,
  z.object({
    Event: EventSchema.exactOptional(),
    Object: ObjectSchema.exactOptional(),
    Tag: TagListSchema.exactOptional(),
  }),
)

export type AttributeRestSearchListItemSchema = z.infer<typeof AttributeRestSearchListItemSchema>

export const AttributeRestSearchListSchema = z.array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchListSchema = z.infer<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = z
  .object({})
  .meta({
    description:
      'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
    examples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]],
  })

export type AttributeStatisticsResponseSchema = z.infer<typeof AttributeStatisticsResponseSchema>

export const DescribeAttributeTypesResponseSchema = z
  .object({
    sane_defaults: z
      .object({})
      .meta({
        examples: [
          {
            md5: { default_category: 'Payload delivery', to_ids: 1 },
            pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
          },
        ],
      })
      .exactOptional(),
    types: z.array(AttributeTypeSchema).exactOptional(),
    categories: z.array(AttributeCategorySchema).exactOptional(),
    category_type_mappings: z
      .object({})
      .meta({
        examples: [
          {
            'Internal reference': ['text', 'link', 'comment', 'other'],
            'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
          },
        ],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Lists available attribute types, default categories and category-type mappings.',
  })

export type DescribeAttributeTypesResponseSchema = z.infer<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = z.int32().min(1).nullable()

export type PageSearchFilterSchema = z.infer<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = z
  .int32()
  .min(0)
  .nullable()
  .meta({
    description:
      "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
  })

export type LimitSearchFilterSchema = z.infer<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ORGNAME'] })

export type OrganisationNameSchema = z.infer<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = z
  .array(z.string().meta({ examples: ['tlp:amber'] }))
  .nullable()

export type TagsRestSearchFilterSchema = z.infer<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = z
  .string()
  .meta({
    description:
      'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
    examples: ['malware'],
  })

export type SearchAllRestSearchFilterSchema = z.infer<typeof SearchAllRestSearchFilterSchema>

export const DateRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({
    description:
      'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
  })

export type DateRestSearchFilterSchema = z.infer<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = z
  .xor([z.int(), z.string()])
  .nullable()
  .meta({
    description:
      'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
  })

export type LastRestSearchFilterSchema = z.infer<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Extends the response with the base64 representation of the attachment, if there is one',
  })

export type WithAttachmentsRestSearchFilterSchema = z.infer<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({
    description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
  })

export type EnforceWarninglistRestSearchFilterSchema = z.infer<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = z.boolean().nullable()

export type ToIDSRestSearchFlagSchema = z.infer<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
  })

export type SoftDeletedFlagValuesToIncludeSchema = z.infer<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = z
  .any()
  .nullable()
  .meta({ description: 'Sharing group ID(s), either as single string or list of IDs' })

export type SharingGroupIDRestSearchFilterSchema = z.infer<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = z
  .string()
  .meta({
    description: 'Specify the decaying model from which the decaying score should be calculated',
  })

export type DecayingModelRestSearchFilterSchema = z.infer<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = z
  .string()
  .meta({ description: 'An alias to override on-the-fly the threshold of the decaying model' })

export type DecayingModelScoreRestSearchFilterSchema = z.infer<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include matching eventUuids in the response' })

export type IncludeEventUUIDRestSearchFlagSchema = z.infer<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include tags of matching events in the response' })

export type IncludeEventTagsRestSearchFlagSchema = z.infer<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include proposals of matching events in the response' })

export type IncludeProposalsRestSearchFlagSchema = z.infer<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = z
  .array(z.string().meta({ examples: ['id'] }))
  .meta({ description: 'List of properties that will be selected in the CSV export' })

export type RequestedAttributesRestSearchFilterSchema = z.infer<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Adds events context fields in the CSV export' })

export type IncludeContextRestSearchFlagSchema = z.infer<typeof IncludeContextRestSearchFlagSchema>

export const HeaderlessRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Removes header in the CSV export' })

export type HeaderlessRestSearchFlagSchema = z.infer<typeof HeaderlessRestSearchFlagSchema>

export const IncludeWarninglistHitsRestSearchFlagSchema = z.boolean().nullable()

export type IncludeWarninglistHitsRestSearchFlagSchema = z.infer<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({ examples: ['mitre-attack'] })

export type AttackGalaxyRestSearchFilterSchema = z.infer<typeof AttackGalaxyRestSearchFilterSchema>

export const ObjectRelationRestSearchFilterSchema = z
  .string()
  .nullable()
  .meta({ description: 'Filter by the attribute object relation value', examples: ['filepath'] })

export type ObjectRelationRestSearchFilterSchema = z.infer<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Extend response with Sightings DB results if the module is enabled' })

export type IncludeSightingDbRestSearchFlagSchema = z.infer<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = z.boolean().nullable()

export type IncludeCorrelationsRestSearchFlagSchema = z.infer<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include all enabled decaying score' })

export type IncludeDecayScoreRestSearchFlagSchema = z.infer<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include all model information of matching events in the response' })

export type IncludeFullModelRestSearchFlagSchema = z.infer<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Should the decayed elements by excluded' })

export type ExcludeDecayedRestSearchFlagSchema = z.infer<typeof ExcludeDecayedRestSearchFlagSchema>

export const AttributesRestSearchReturnFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'Format of the response payload' })

export type AttributesRestSearchReturnFormatSchema = z.infer<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = z.object({
  page: PageSearchFilterSchema.exactOptional(),
  limit: LimitSearchFilterSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  value1: AttributeValueSchema.exactOptional(),
  value2: AttributeValueSchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
  tags: TagsRestSearchFilterSchema.exactOptional(),
  searchall: SearchAllRestSearchFilterSchema.exactOptional(),
  from: DateRestSearchFilterSchema.exactOptional(),
  to: DateRestSearchFilterSchema.exactOptional(),
  last: LastRestSearchFilterSchema.exactOptional(),
  eventid: EventIdSchema.exactOptional(),
  withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  attribute_timestamp: TimestampSchema.exactOptional(),
  enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
  to_ids: ToIDSRestSearchFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
  event_timestamp: TimestampSchema.exactOptional(),
  threat_level_id: ThreatLevelIdSchema.exactOptional(),
  eventinfo: z.string().meta({ description: 'Quick event description' }).exactOptional(),
  sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
  decayingModel: DecayingModelRestSearchFilterSchema.exactOptional(),
  score: DecayingModelScoreRestSearchFilterSchema.exactOptional(),
  first_seen: z
    .string()
    .meta({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    })
    .exactOptional(),
  last_seen: z
    .string()
    .meta({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    })
    .exactOptional(),
  includeEventUuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  includeEventTags: IncludeEventTagsRestSearchFlagSchema.exactOptional(),
  includeProposals: IncludeProposalsRestSearchFlagSchema.exactOptional(),
  requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
  includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
  headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
  includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
  attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
  object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
  includeSightings: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
  includeCorrelations: IncludeCorrelationsRestSearchFlagSchema.exactOptional(),
  modelOverrides: DecayingModelParametersSchema.exactOptional(),
  includeDecayScore: IncludeDecayScoreRestSearchFlagSchema.exactOptional(),
  includeFullModel: IncludeFullModelRestSearchFlagSchema.exactOptional(),
  excludeDecayed: ExcludeDecayedRestSearchFlagSchema.exactOptional(),
  returnFormat: AttributesRestSearchReturnFormatSchema.exactOptional(),
})

export type AttributeRestSearchFilterSchema = z.infer<typeof AttributeRestSearchFilterSchema>

export const EventOrganisationSchema = z.object({
  id: OrganisationIdSchema.exactOptional(),
  name: OrganisationNameSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
})

export type EventOrganisationSchema = z.infer<typeof EventOrganisationSchema>

export const EventTagIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventTagIdSchema = z.infer<typeof EventTagIdSchema>

export const IsLocalSchema = z.boolean()

export type IsLocalSchema = z.infer<typeof IsLocalSchema>

export const EventTagSchema = z.object({
  id: EventTagIdSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  tag_id: TagIdSchema.exactOptional(),
  local: IsLocalSchema.exactOptional(),
  Tag: TagSchema.exactOptional(),
})

export type EventTagSchema = z.infer<typeof EventTagSchema>

export const EventTagListSchema = z.array(EventTagSchema)

export type EventTagListSchema = z.infer<typeof EventTagListSchema>

export const EventReportIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type EventReportIdSchema = z.infer<typeof EventReportIdSchema>

export const EventReportNameSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Report of the incident'] })

export type EventReportNameSchema = z.infer<typeof EventReportNameSchema>

export const EventReportValueSchema = z.string()

export type EventReportValueSchema = z.infer<typeof EventReportValueSchema>

export const EventReportNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  name: EventReportNameSchema.exactOptional(),
  content: EventReportValueSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  timestamp: NullableTimestampSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
})

export type EventReportNoIdSchema = z.infer<typeof EventReportNoIdSchema>

export const EventReportSchema = z.intersection(
  z.object({ id: EventReportIdSchema.exactOptional() }),
  EventReportNoIdSchema,
)

export type EventReportSchema = z.infer<typeof EventReportSchema>

export const FeedIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type FeedIdSchema = z.infer<typeof FeedIdSchema>

export const FeedNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['CIRCL OSINT Feed'] })

export type FeedNameSchema = z.infer<typeof FeedNameSchema>

export const FeedProviderSchema = z.string().meta({ examples: ['CIRCL'] })

export type FeedProviderSchema = z.infer<typeof FeedProviderSchema>

export const FeedUrlSchema = z
  .string()
  .meta({ examples: ['https://www.circl.lu/doc/misp/feed-osint'] })

export type FeedUrlSchema = z.infer<typeof FeedUrlSchema>

export const FeedRulesSchema = z
  .string()
  .nullable()
  .meta({
    description: 'Stringified JSON filter rules.',
    examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
  })

export type FeedRulesSchema = z.infer<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = z.boolean()

export type FeedEnabledFlagSchema = z.infer<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = z.boolean()

export type IsDefaultSchema = z.infer<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = z.enum(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormatSchema = z.infer<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = z
  .boolean()
  .meta({ description: 'target_event option might be considered' })

export type FeedFixedEventSchema = z.infer<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = z
  .boolean()
  .meta({ description: 'Merge attributes (only add new attribute, remove revoked attributes)' })

export type FeedDeltaMergeFlagSchema = z.infer<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to Off for this feed' })

export type FeedOverrideIDSFlagSchema = z.infer<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = z
  .string()
  .nullable()
  .meta({
    examples: [
      '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
    ],
  })

export type FeedSettingsSchema = z.infer<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = z
  .enum(['local', 'network'])
  .meta({
    description:
      'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
  })

export type FeedInputSourceSchema = z.infer<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to Off for this feed' })

export type FeedDeleteLocalFileFlagSchema = z.infer<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = z
  .boolean()
  .meta({ description: 'The lookup will not be visible in the feed correlation' })

export type FeedLookupVisibleFlagSchema = z.infer<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = z
  .string()
  .nullable()
  .meta({
    description: 'Headers to be passed with the requests. All separated by \n',
    examples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'],
  })

export type FeedHeadersSchema = z.infer<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = z.boolean().meta({ description: 'The feed is cached' })

export type FeedCachingEnabledFlagSchema = z.infer<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = z
  .boolean()
  .meta({ description: 'The IDS flags will be set to On for this feed' })

export type FeedForceToIDSFlagSchema = z.infer<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = z.union([TimestampSchema, z.boolean()]).nullable()

export type FeedCacheTimestampSchema = z.infer<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = z.object({
  name: FeedNameSchema.exactOptional(),
  provider: FeedProviderSchema.exactOptional(),
  url: FeedUrlSchema.exactOptional(),
  rules: FeedRulesSchema.exactOptional(),
  enabled: FeedEnabledFlagSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  tag_id: TagIdSchema.exactOptional(),
  default: IsDefaultSchema.exactOptional(),
  source_format: FeedSourceFormatSchema.exactOptional(),
  fixed_event: FeedFixedEventSchema.exactOptional(),
  delta_merge: FeedDeltaMergeFlagSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  publish: PublishedFlagSchema.exactOptional(),
  override_ids: FeedOverrideIDSFlagSchema.exactOptional(),
  settings: FeedSettingsSchema.exactOptional(),
  input_source: FeedInputSourceSchema.exactOptional(),
  delete_local_file: FeedDeleteLocalFileFlagSchema.exactOptional(),
  lookup_visible: FeedLookupVisibleFlagSchema.exactOptional(),
  headers: FeedHeadersSchema.exactOptional(),
  caching_enabled: FeedCachingEnabledFlagSchema.exactOptional(),
  force_to_ids: FeedForceToIDSFlagSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  cache_timestamp: FeedCacheTimestampSchema.exactOptional(),
})

export type FeedNoIdSchema = z.infer<typeof FeedNoIdSchema>

export const FeedSchema = z.intersection(
  z.object({ id: FeedIdSchema.exactOptional() }),
  FeedNoIdSchema,
)

export type FeedSchema = z.infer<typeof FeedSchema>

type ExtendedEventType = z.infer<typeof EventSchema> & {
  Feed?: z.infer<typeof FeedSchema>
  Org?: z.infer<typeof EventOrganisationSchema>
  Orgc?: z.infer<typeof EventOrganisationSchema>
  Attribute?: z.infer<typeof AttributeListSchema>
  ShadowAttribute?: z.infer<typeof AttributeListSchema>
  RelatedEvent?: { Event?: ExtendedEventType }[]
  Galaxy?: z.infer<typeof GalaxySchema>[]
  Object?: z.infer<typeof ObjectSchema>[]
  EventReport?: z.infer<typeof EventReportSchema>[]
  Tag?: z.infer<typeof TagListSchema>
}

export const ExtendedEventSchema: z.ZodType<ExtendedEventType> = z.intersection(
  EventSchema,
  z.object({
    Feed: FeedSchema.exactOptional(),
    Org: EventOrganisationSchema.exactOptional(),
    Orgc: EventOrganisationSchema.exactOptional(),
    Attribute: AttributeListSchema.exactOptional(),
    ShadowAttribute: AttributeListSchema.exactOptional(),
    RelatedEvent: z
      .array(z.object({ Event: z.lazy(() => ExtendedEventSchema).exactOptional() }))
      .exactOptional(),
    Galaxy: z.array(GalaxySchema).exactOptional(),
    Object: z.array(ObjectSchema).exactOptional(),
    EventReport: z.array(EventReportSchema).exactOptional(),
    Tag: TagListSchema.exactOptional(),
  }),
)

export type ExtendedEventSchema = z.infer<typeof ExtendedEventSchema>

export const EditedEventSchema = z.object({
  Event: z
    .intersection(
      ExtendedEventSchema,
      z.object({
        event_creator_email: z.email().exactOptional(),
        Galaxy: z.array(GalaxySchema).exactOptional(),
        Object: z.array(ObjectSchema).exactOptional(),
        EventReport: z.array(EventReportSchema).exactOptional(),
        Tag: z.array(TagSchema).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type EditedEventSchema = z.infer<typeof EditedEventSchema>

export const SlimEventSchema = z.object({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: UUIDSchema.exactOptional(),
})

export type SlimEventSchema = z.infer<typeof SlimEventSchema>

export const EventListSchema = z.array(EventSchema)

export type EventListSchema = z.infer<typeof EventListSchema>

export const ExtendedEventListSchema = z.array(ExtendedEventSchema)

export type ExtendedEventListSchema = z.infer<typeof ExtendedEventListSchema>

export const SlimEventListSchema = z.array(SlimEventSchema)

export type SlimEventListSchema = z.infer<typeof SlimEventListSchema>

export const EventRestSearchListSchema = z.array(
  z.object({ Event: z.intersection(ExtendedEventSchema, SlimEventSchema).exactOptional() }),
)

export type EventRestSearchListSchema = z.infer<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = z
  .string()
  .max(255)
  .meta({ examples: ['sensor'] })

export type ObjectRelationSchema = z.infer<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = z.intersection(
  ObjectSchema,
  z.object({
    Event: z
      .object({
        id: EventIdSchema.exactOptional(),
        info: EventInfoSchema.exactOptional(),
        org_id: OrganisationIdSchema.exactOptional(),
        orgc_id: OrganisationIdSchema.exactOptional(),
      })
      .exactOptional(),
  }),
)

export type ExtendedObjectSchema = z.infer<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ObjectTemplateIdSchema = z.infer<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = z.object({ Object: ObjectSchema.exactOptional() })

export type ObjectRestSearchListSchema = z.infer<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include also exportable tags' })

export type IncludeAllTagsRestSearchFilterSchema = z.infer<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = z
  .boolean()
  .default(false)
  .meta({
    description:
      'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
  })

export type AllowProposalBlockingRestSearchFlagSchema = z.infer<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({
    description:
      'Will only return the metadata of the given query scope, contained data is omitted.',
  })

export type MetadataRestSearchFilterSchema = z.infer<typeof MetadataRestSearchFilterSchema>

export const ObjectsRestSearchReturnFormatSchema = z
  .literal('json')
  .meta({ description: 'Format of the response payload' })

export type ObjectsRestSearchReturnFormatSchema = z.infer<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = z.object({
  page: PageSearchFilterSchema.exactOptional(),
  limit: LimitSearchFilterSchema.exactOptional(),
  quickFilter: SearchAllRestSearchFilterSchema.exactOptional(),
  searchall: SearchAllRestSearchFilterSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  object_name: ObjectNameSchema.exactOptional(),
  object_template_uuid: UUIDSchema.exactOptional(),
  object_template_version: ObjectTemplateVersionSchema.exactOptional(),
  eventid: EventIdSchema.exactOptional(),
  eventinfo: EventInfoSchema.exactOptional(),
  ignore: z
    .boolean()
    .default(false)
    .meta({
      description: 'If true matches both true and false values for `to_ids` and `published`',
    })
    .exactOptional(),
  from: DateRestSearchFilterSchema.exactOptional(),
  to: DateRestSearchFilterSchema.exactOptional(),
  date: DateRestSearchFilterSchema.exactOptional(),
  tags: TagsRestSearchFilterSchema.exactOptional(),
  last: LastRestSearchFilterSchema.exactOptional(),
  event_timestamp: TimestampSchema.exactOptional(),
  publish_timestamp: TimestampSchema.exactOptional(),
  org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  value: AttributeValueSchema.exactOptional(),
  type: AttributeTypeSchema.exactOptional(),
  category: AttributeCategorySchema.exactOptional(),
  object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
  attribute_timestamp: TimestampSchema.exactOptional(),
  first_seen: NullableMicroTimestampSchema.exactOptional(),
  last_seen: NullableMicroTimestampSchema.exactOptional(),
  comment: AttributeCommentSchema.exactOptional(),
  to_ids: ToIDSRestSearchFlagSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
  enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
  includeAllTags: IncludeAllTagsRestSearchFilterSchema.exactOptional(),
  includeEventUuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  include_event_uuid: IncludeEventUUIDRestSearchFlagSchema.exactOptional(),
  includeEventTags: IncludeEventTagsRestSearchFlagSchema.exactOptional(),
  includeProposals: IncludeProposalsRestSearchFlagSchema.exactOptional(),
  includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
  includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
  includeSightings: IncludeContextRestSearchFlagSchema.exactOptional(),
  includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
  includeCorrelations: IncludeCorrelationsRestSearchFlagSchema.exactOptional(),
  includeDecayScore: IncludeDecayScoreRestSearchFlagSchema.exactOptional(),
  includeFullModel: IncludeFullModelRestSearchFlagSchema.exactOptional(),
  allow_proposal_blocking: AllowProposalBlockingRestSearchFlagSchema.exactOptional(),
  metadata: MetadataRestSearchFilterSchema.exactOptional(),
  attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
  excludeDecayed: ExcludeDecayedRestSearchFlagSchema.exactOptional(),
  decayingModel: DecayingModelRestSearchFilterSchema.exactOptional(),
  modelOverrides: DecayingModelParametersSchema.exactOptional(),
  score: DecayingModelScoreRestSearchFilterSchema.exactOptional(),
  returnFormat: ObjectsRestSearchReturnFormatSchema.exactOptional(),
})

export type ObjectRestSearchFilterSchema = z.infer<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type SightingIdSchema = z.infer<typeof SightingIdSchema>

export const SightingSchema = z.object({
  id: SightingIdSchema.exactOptional(),
  attribute_id: AttributeIdSchema.exactOptional(),
  event_id: EventIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  date_sighting: TimestampSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  source: z.string().exactOptional(),
  type: z.string().exactOptional(),
  attribute_uuid: UUIDSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
    })
    .exactOptional(),
})

export type SightingSchema = z.infer<typeof SightingSchema>

export const GalaxyClusterIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyClusterIdSchema = z.infer<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Brute Force - T1110'] })

export type GalaxyClusterValueSchema = z.infer<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = z
  .string()
  .max(255)
  .meta({ examples: ['mitre-enterprise-attack-attack-pattern'] })

export type GalaxyClusterTypeSchema = z.infer<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = z
  .string()
  .max(65535)
  .meta({
    examples: [
      'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
    ],
  })

export type GalaxyClusterDescriptionSchema = z.infer<typeof GalaxyClusterDescriptionSchema>

export const GalaxyClusterSourceSchema = z
  .string()
  .max(255)
  .meta({ examples: ['https://github.com/mitre/cti'] })

export type GalaxyClusterSourceSchema = z.infer<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = z.array(z.string().meta({ examples: ['MITRE'] }))

export type GalaxyClusterAuthorsSchema = z.infer<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['1'] })

export type GalaxyClusterVersionSchema = z.infer<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type GalaxyElementIdSchema = z.infer<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = z
  .string()
  .max(255)
  .meta({ examples: ['categories'] })

export type GalaxyElementKeySchema = z.infer<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Military'] })

export type GalaxyElementValueSchema = z.infer<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = z.object({
  id: GalaxyElementIdSchema.exactOptional(),
  galaxy_cluster_id: GalaxyClusterIdSchema.exactOptional(),
  key: GalaxyElementKeySchema.exactOptional(),
  value: GalaxyElementValueSchema.exactOptional(),
})

export type GalaxyElementSchema = z.infer<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = z.array(GalaxyElementSchema)

export type GalaxyElementListSchema = z.infer<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = z.array(GalaxyElementSchema)

export type GalaxyClusterRelationListSchema = z.infer<typeof GalaxyClusterRelationListSchema>

export const GalaxyClusterNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  collection_uuid: UUIDSchema.exactOptional(),
  type: GalaxyClusterTypeSchema.exactOptional(),
  value: GalaxyClusterValueSchema.exactOptional(),
  tag_name: TagNameSchema.exactOptional(),
  description: GalaxyClusterDescriptionSchema.exactOptional(),
  galaxy_id: GalaxyIdSchema.exactOptional(),
  source: GalaxyClusterSourceSchema.exactOptional(),
  authors: GalaxyClusterAuthorsSchema.exactOptional(),
  version: GalaxyClusterVersionSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  orgc_id: OrganisationIdSchema.exactOptional(),
  default: IsDefaultSchema.exactOptional(),
  locked: IsLockedSchema.exactOptional(),
  extends_uuid: ExtendsUUIDSchema.exactOptional(),
  extends_version: GalaxyClusterVersionSchema.exactOptional(),
  published: PublishedFlagSchema.exactOptional(),
  deleted: SoftDeletedFlagSchema.exactOptional(),
  GalaxyElement: z.array(GalaxyElementSchema).exactOptional(),
})

export type GalaxyClusterNoIdSchema = z.infer<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = z.intersection(
  GalaxyClusterNoIdSchema,
  z.object({ Galaxy: z.object({ uuid: UUIDSchema.exactOptional() }).exactOptional() }),
)

export type GalaxyClusterNoIdWithGalaxySchema = z.infer<typeof GalaxyClusterNoIdWithGalaxySchema>

export const GalaxyClusterSchema = z
  .intersection(z.object({ id: GalaxyClusterIdSchema.exactOptional() }), GalaxyClusterNoIdSchema)
  .meta({
    description:
      'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
  })

export type GalaxyClusterSchema = z.infer<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = z
  .string()
  .max(255)
  .nullable()
  .meta({ examples: ['ADMIN'] })

export type OrganisationTypeSchema = z.infer<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = z.object({
  name: OrganisationNameSchema.exactOptional(),
  date_created: z
    .string()
    .meta({ examples: ['2021-06-14 14:29:19'] })
    .exactOptional(),
  date_modified: z
    .string()
    .meta({ examples: ['2021-06-14 14:29:19'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  type: OrganisationTypeSchema.exactOptional(),
  nationality: z.string().exactOptional(),
  sector: z.string().exactOptional(),
  created_by: UserIdSchema.exactOptional(),
  uuid: z.string().exactOptional(),
  contacts: z.string().nullable().exactOptional(),
  local: z.boolean().exactOptional(),
  restricted_to_domain: z.array(z.hostname()).exactOptional(),
  landingpage: z.string().nullable().exactOptional(),
  user_count: z
    .string()
    .regex(/^\d+$/)
    .nullable()
    .meta({ examples: ['3'] })
    .exactOptional(),
  created_by_email: z.string().nullable().exactOptional(),
})

export type OrganisationNoIdSchema = z.infer<typeof OrganisationNoIdSchema>

export const OrganisationSchema = z.intersection(
  z.object({ id: OrganisationIdSchema.exactOptional() }),
  OrganisationNoIdSchema,
)

export type OrganisationSchema = z.infer<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = z
  .intersection(
    GalaxyClusterSchema,
    z.object({
      Galaxy: GalaxySchema.exactOptional(),
      GalaxyClusterRelation: GalaxyClusterRelationListSchema.exactOptional(),
      Org: OrganisationSchema.exactOptional(),
      Orgc: OrganisationSchema.exactOptional(),
      tag_count: z.int32().exactOptional(),
      tag_id: TagIdSchema.exactOptional(),
    }),
  )
  .meta({ description: "A galaxy cluster with all it's details." })

export type ExtendedGalaxyClusterSchema = z.infer<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = z
  .object({
    Galaxy: GalaxySchema.exactOptional(),
    GalaxyCluster: z.array(GalaxyClusterSchema).exactOptional(),
  })
  .meta({ description: "A galaxy with it's galaxy cluster details." })

export type ExtendedGalaxySchema = z.infer<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = z
  .object({
    name: GalaxyNameSchema.exactOptional(),
    type: GalaxyTypeSchema.exactOptional(),
    authors: GalaxyClusterAuthorsSchema.exactOptional(),
    version: z.xor([z.boolean(), GalaxyClusterVersionSchema]).exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    source: GalaxyClusterSourceSchema.exactOptional(),
    values: z
      .array(
        z.object({
          description: GalaxyClusterDescriptionSchema.exactOptional(),
          uuid: UUIDSchema.exactOptional(),
          value: GalaxyClusterValueSchema.exactOptional(),
          extends_uuid: ExtendsUUIDSchema.exactOptional(),
          extends_Version: GalaxyClusterVersionSchema.exactOptional(),
          meta: z
            .object({})
            .meta({
              description:
                'Each Galaxy element associated to this cluster represents a key-value property.',
              examples: [
                [
                  { categories: 'botnet' },
                  { refs: 'http://example.com' },
                  { aliases: ['malware', 'win32', 'windows'] },
                  { topics: ['Windows', 'Malware'] },
                ],
              ],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Galaxy and clusters representation in misp-galaxy format.' })

export type GalaxyMispFormatSchema = z.infer<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = z
  .string()
  .meta({
    description:
      'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
    examples: ['botnet'],
  })

export type GalaxyValueSearchFilterSchema = z.infer<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = z.object({
  GalaxyCluster: GalaxyClusterNoIdWithGalaxySchema.exactOptional(),
})

export type ImportGalaxyClusterItemSchema = z.infer<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TagCollectionIdSchema = z.infer<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TaxonomyIdSchema = z.infer<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = z.string().meta({ examples: ['tlp'] })

export type TaxonomyNamespaceSchema = z.infer<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = z
  .string()
  .meta({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  })

export type TaxonomyDescriptionSchema = z.infer<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['5'] })

export type TaxonomyVersionSchema = z.infer<typeof TaxonomyVersionSchema>

export const TaxonomySchema = z.object({
  id: TaxonomyIdSchema.exactOptional(),
  namespace: TaxonomyNamespaceSchema.exactOptional(),
  description: TaxonomyDescriptionSchema.exactOptional(),
  version: TaxonomyVersionSchema.exactOptional(),
  enabled: z.boolean().exactOptional(),
  exclusive: z.boolean().exactOptional(),
  required: z.boolean().exactOptional(),
})

export type TaxonomySchema = z.infer<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type TaxonomyPredicateIdSchema = z.infer<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = z.string().meta({ examples: ['white'] })

export type TaxonomyPredicateValueSchema = z.infer<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = z
  .string()
  .meta({
    examples: ['(TLP:WHITE) Information can be shared publicly in accordance with the law.'],
  })

export type TaxonomyPredicateExpandedSchema = z.infer<typeof TaxonomyPredicateExpandedSchema>

export const TaxonomyPredicateDescriptionSchema = z
  .string()
  .meta({
    examples: [
      'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
    ],
  })

export type TaxonomyPredicateDescriptionSchema = z.infer<typeof TaxonomyPredicateDescriptionSchema>

export const TaxonomyPredicateSchema = z.object({
  id: TaxonomyPredicateIdSchema.exactOptional(),
  taxonomy_id: TaxonomyIdSchema.exactOptional(),
  value: TaxonomyPredicateValueSchema.exactOptional(),
  expanded: TaxonomyPredicateExpandedSchema.exactOptional(),
  colour: z
    .string()
    .meta({ examples: ['#ffffff'] })
    .exactOptional(),
  description: TaxonomyPredicateDescriptionSchema.exactOptional(),
  exclusive: z.boolean().exactOptional(),
  numerical_value: z.int().nullable().exactOptional(),
})

export type TaxonomyPredicateSchema = z.infer<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = z.object({
  Tag: TagSchema.exactOptional(),
  Taxonomy: TaxonomySchema.exactOptional(),
  TaxonomyPredicate: TaxonomyPredicateSchema.exactOptional(),
  GalaxyCluster: GalaxyClusterSchema.exactOptional(),
})

export type ExtendedTagSchema = z.infer<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = z.object({
  value: TaxonomyPredicateValueSchema.exactOptional(),
  expanded: TaxonomyPredicateExpandedSchema.exactOptional(),
})

export type TaxonomyPredicateExportSchema = z.infer<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = z.object({
  value: z
    .string()
    .meta({ examples: ['spam'] })
    .exactOptional(),
  expanded: z
    .string()
    .meta({ examples: ['spam'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      examples: [
        'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
      ],
    })
    .exactOptional(),
})

export type TaxonomyEntryExportSchema = z.infer<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = z.object({
  predicate: TaxonomyPredicateValueSchema.exactOptional(),
  entry: z.array(TaxonomyEntryExportSchema).exactOptional(),
})

export type TaxonomyValueExportSchema = z.infer<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = z.object({
  tag: TagNameSchema.exactOptional(),
  expanded: z.string().exactOptional(),
  description: z.string().exactOptional(),
  exclusive_predicate: z.boolean().exactOptional(),
  existing_tag: z.boolean().exactOptional(),
})

export type TaxonomyEntrySchema = z.infer<typeof TaxonomyEntrySchema>

export const ServerIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ServerIdSchema = z.infer<typeof ServerIdSchema>

export const RoleIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type RoleIdSchema = z.infer<typeof RoleIdSchema>

export const UserNoIdSchema = z.object({
  org_id: OrganisationIdSchema.exactOptional(),
  server_id: ServerIdSchema.exactOptional(),
  email: z.email().exactOptional(),
  autoalert: z.boolean().exactOptional(),
  authkey: z
    .string()
    .length(40)
    .nullable()
    .meta({
      description:
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
    })
    .exactOptional(),
  invited_by: UserIdSchema.exactOptional(),
  gpgkey: z.string().nullable().exactOptional(),
  certif_public: z.string().nullable().exactOptional(),
  nids_sid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .meta({ examples: ['4000000'] })
    .exactOptional(),
  termsaccepted: z.boolean().exactOptional(),
  newsread: TimestampSchema.exactOptional(),
  role_id: RoleIdSchema.exactOptional(),
  change_pw: z.enum(['0', '1']).meta({ description: 'Password change required.' }).exactOptional(),
  contactalert: z.boolean().exactOptional(),
  disabled: z.boolean().exactOptional(),
  expiration: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  current_login: TimestampSchema.exactOptional(),
  last_login: TimestampSchema.exactOptional(),
  force_logout: z.boolean().exactOptional(),
  date_created: TimestampSchema.exactOptional(),
  date_modified: TimestampSchema.exactOptional(),
})

export type UserNoIdSchema = z.infer<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = z.intersection(
  UserNoIdSchema,
  z.object({ events: z.number().exactOptional(), attributes: z.number().exactOptional() }),
)

export type ExtendedTaxonomyEntrySchema = z.infer<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = z.object({
  widget: z
    .string()
    .meta({ examples: ['MispStatusWidget'] })
    .exactOptional(),
  position: z
    .object({
      x: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['0'] })
        .exactOptional(),
      y: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['0'] })
        .exactOptional(),
      width: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['2'] })
        .exactOptional(),
      height: z
        .string()
        .regex(/^\d+$/)
        .meta({ examples: ['2'] })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DashboardUserSettingSchema = z.infer<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = z
  .object({})
  .meta({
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
  })

export type PublishAlertFilterUserSettingSchema = z.infer<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = z.boolean()

export type DashboardAccessUserSettingSchema = z.infer<typeof DashboardAccessUserSettingSchema>

export const HomepageUserSettingSchema = z.object({
  path: z
    .string()
    .meta({ examples: ['/events/index'] })
    .exactOptional(),
})

export type HomepageUserSettingSchema = z.infer<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = z
  .object({})
  .meta({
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
  })

export type DefaultRestSearchParametersUserSettingSchema = z.infer<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = z
  .object({})
  .meta({ examples: [[{ "false-positive:risk='medium'": 99 }]] })

export type TagNumericalValueOverrideUserSettingSchema = z.infer<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = z.array(
  z.string().meta({ examples: ['clusters'] }),
)

export type EventIndexHideColumnsUserSettingSchema = z.infer<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type UserSettingIdSchema = z.infer<typeof UserSettingIdSchema>

export const UserSettingNameSchema = z.enum([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingNameSchema = z.infer<typeof UserSettingNameSchema>

export const UserSettingSchema = z.object({
  id: UserSettingIdSchema.exactOptional(),
  setting: UserSettingNameSchema.exactOptional(),
  value: z
    .union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ])
    .exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
})

export type UserSettingSchema = z.infer<typeof UserSettingSchema>

export const ViewUserSettingsSchema = z.object({
  publish_alert_filter: PublishAlertFilterUserSettingSchema.exactOptional(),
  dashboard_access: DashboardAccessUserSettingSchema.exactOptional(),
  dashboard: z.array(DashboardUserSettingSchema).exactOptional(),
  homepage: HomepageUserSettingSchema.exactOptional(),
  default_restsearch_parameters: DefaultRestSearchParametersUserSettingSchema.exactOptional(),
  tag_numerical_value_override: TagNumericalValueOverrideUserSettingSchema.exactOptional(),
  event_index_hide_columns: EventIndexHideColumnsUserSettingSchema.exactOptional(),
})

export type ViewUserSettingsSchema = z.infer<typeof ViewUserSettingsSchema>

export const UserSchema = z.intersection(
  z.object({ id: UserIdSchema.exactOptional() }),
  UserNoIdSchema,
)

export type UserSchema = z.infer<typeof UserSchema>

export const RoleNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['ORGNAME'] })

export type RoleNameSchema = z.infer<typeof RoleNameSchema>

export const RoleSchema = z.object({
  id: RoleIdSchema.exactOptional(),
  name: RoleNameSchema.exactOptional(),
  perm_add: z.boolean().exactOptional(),
  perm_modify: z.boolean().exactOptional(),
  perm_modify_org: z.boolean().exactOptional(),
  perm_publish: z.boolean().exactOptional(),
  perm_delegate: z.boolean().exactOptional(),
  perm_sync: z.boolean().exactOptional(),
  perm_admin: z.boolean().exactOptional(),
  perm_audit: z.boolean().exactOptional(),
  perm_auth: z.boolean().exactOptional(),
  perm_site_admin: z.boolean().exactOptional(),
  perm_regexp_access: z.boolean().exactOptional(),
  perm_tagger: z.boolean().exactOptional(),
  perm_template: z.boolean().exactOptional(),
  perm_sharing_group: z.boolean().exactOptional(),
  perm_tag_editor: z.boolean().exactOptional(),
  perm_sighting: z.boolean().exactOptional(),
  perm_object_template: z.boolean().exactOptional(),
  perm_publish_zmq: z.boolean().exactOptional(),
  perm_publish_kafka: z.boolean().exactOptional(),
  perm_decaying: z.boolean().exactOptional(),
  perm_galaxy_editor: z.boolean().exactOptional(),
  default_role: z.boolean().exactOptional(),
  memory_limit: z
    .string()
    .regex(/^\d+$|^$/)
    .nullable()
    .exactOptional(),
  max_execution_time: z
    .string()
    .regex(/^\d+$|^$/)
    .nullable()
    .exactOptional(),
  restricted_to_site_admin: z.boolean().exactOptional(),
  enforce_rate_limit: z.boolean().exactOptional(),
  rate_limit_count: z.string().regex(/^\d+$/).exactOptional(),
  permission: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['3'] })
    .exactOptional(),
  permission_description: z
    .string()
    .meta({ examples: ['publish'] })
    .exactOptional(),
})

export type RoleSchema = z.infer<typeof RoleSchema>

export const ExtendedUserSchema = z.intersection(
  UserSchema,
  z.object({
    User: UserSchema.exactOptional(),
    Role: RoleSchema.exactOptional(),
    UserSetting: ViewUserSettingsSchema.exactOptional(),
  }),
)

export type ExtendedUserSchema = z.infer<typeof ExtendedUserSchema>

export const UserListItemSchema = z.object({
  User: UserSchema.exactOptional(),
  Role: RoleSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
    })
    .exactOptional(),
})

export type UserListItemSchema = z.infer<typeof UserListItemSchema>

export const UserListSchema = z.array(UserListItemSchema)

export type UserListSchema = z.infer<typeof UserListSchema>

export const OrganisationListItemSchema = z.object({
  Organisation: OrganisationSchema.exactOptional(),
})

export type OrganisationListItemSchema = z.infer<typeof OrganisationListItemSchema>

export const OrganisationListSchema = z.array(OrganisationListItemSchema)

export type OrganisationListSchema = z.infer<typeof OrganisationListSchema>

export const ServerNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Phishing Server'] })

export type ServerNameSchema = z.infer<typeof ServerNameSchema>

export const AuthKeyRawSchema = z
  .string()
  .length(40)
  .meta({ examples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] })

export type AuthKeyRawSchema = z.infer<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = z.object({
  name: ServerNameSchema.exactOptional(),
  url: z
    .string()
    .meta({ examples: ['https://misppriv.circl.lu'] })
    .exactOptional(),
  authkey: AuthKeyRawSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  push: z.boolean().exactOptional(),
  pull: z.boolean().exactOptional(),
  push_sightings: z.boolean().exactOptional(),
  push_galaxy_clusters: z.boolean().exactOptional(),
  pull_galaxy_clusters: z.boolean().exactOptional(),
  lastpulledid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  lastpushedid: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['12345'] })
    .exactOptional(),
  organization: z.string().nullable().exactOptional(),
  remote_org_id: OrganisationIdSchema.exactOptional(),
  publish_without_email: z.boolean().exactOptional(),
  unpublish_event: z.boolean().exactOptional(),
  self_signed: z.boolean().exactOptional(),
  pull_rules: z
    .string()
    .meta({
      description: 'Stringified JSON rules for pulling events from this server.',
      examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
    })
    .exactOptional(),
  push_rules: z
    .string()
    .meta({
      description: 'Stringified JSON rules for pushing events from this server.',
      examples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'],
    })
    .exactOptional(),
  cert_file: z
    .string()
    .nullable()
    .meta({ description: 'Base64 encoded certificate' })
    .exactOptional(),
  client_cert_file: z
    .string()
    .nullable()
    .meta({ description: 'Base64 encoded client certificate' })
    .exactOptional(),
  internal: z.boolean().exactOptional(),
  skip_proxy: z.boolean().exactOptional(),
  caching_enabled: z.boolean().exactOptional(),
  priority: z
    .string()
    .regex(/^\d+$/)
    .max(10)
    .nullable()
    .meta({ examples: ['1'] })
    .exactOptional(),
  cache_timestamp: z.boolean().exactOptional(),
})

export type ServerNoIdSchema = z.infer<typeof ServerNoIdSchema>

export const ServerSchema = z.intersection(
  z.object({ id: ServerIdSchema.exactOptional() }),
  ServerNoIdSchema,
)

export type ServerSchema = z.infer<typeof ServerSchema>

export const ServerListItemSchema = z.object({
  Server: ServerSchema.exactOptional(),
  Organisation: OrganisationSchema.exactOptional(),
  RemoteOrg: OrganisationSchema.exactOptional(),
  User: z.array(UserSchema).exactOptional(),
})

export type ServerListItemSchema = z.infer<typeof ServerListItemSchema>

export const ServerListSchema = z.array(ServerListItemSchema)

export type ServerListSchema = z.infer<typeof ServerListSchema>

export const PhpServerSettingSchema = z.object({
  explanation: z
    .string()
    .meta({
      examples: [
        'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
      ],
    })
    .exactOptional(),
  recommended: z.union([z.int().meta({ examples: [300] }), z.string()]).exactOptional(),
  unit: z
    .string()
    .meta({ examples: ['seconds'] })
    .exactOptional(),
  value: z.union([z.int32().meta({ examples: [300] }), z.string()]).exactOptional(),
})

export type PhpServerSettingSchema = z.infer<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = z.object({
  version: z
    .string()
    .meta({ examples: ['1.2.0.11'] })
    .exactOptional(),
  expected: z
    .string()
    .meta({ examples: ['>1.2.0.9'] })
    .exactOptional(),
  status: z
    .int32()
    .min(0)
    .meta({ examples: [1] })
    .exactOptional(),
})

export type ServerPackageVersionSchema = z.infer<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = z.object({
  used: z
    .string()
    .meta({ examples: ['207.63MB'] })
    .exactOptional(),
  reclaimable: z
    .string()
    .meta({ examples: ['5MB'] })
    .exactOptional(),
  table: z
    .string()
    .meta({ examples: ['attributes'] })
    .exactOptional(),
})

export type DatabaseTableDiagnosticsSchema = z.infer<typeof DatabaseTableDiagnosticsSchema>

export const MispSettingSchema = z.object({
  level: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
  value: z.union([z.string(), z.boolean(), z.number()]).exactOptional(),
  errorMessage: z
    .string()
    .nullable()
    .meta({
      examples: [
        'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
      ],
    })
    .exactOptional(),
  test: z
    .union([z.string().meta({ examples: ['testBaseURL'] }), z.boolean()])
    .nullable()
    .exactOptional(),
  type: z
    .enum(['string', 'boolean', 'numeric'])
    .meta({ examples: ['string'] })
    .exactOptional(),
  null: z.boolean().nullable().exactOptional(),
  subGroup: z
    .string()
    .nullable()
    .meta({ examples: ['Enrichment'] })
    .exactOptional(),
  cli_only: z
    .int()
    .nullable()
    .meta({ examples: [1] })
    .exactOptional(),
  redacted: z.boolean().nullable().exactOptional(),
  optionsSource: z.object({}).nullable().exactOptional(),
  afterHook: z
    .string()
    .nullable()
    .meta({ examples: ['cleanCacheFiles'] })
    .exactOptional(),
  error: z
    .int()
    .nullable()
    .meta({ examples: [1] })
    .exactOptional(),
  tab: z
    .string()
    .meta({ examples: ['MISP'] })
    .exactOptional(),
  setting: z
    .string()
    .meta({ examples: ['MISP.baseurl'] })
    .exactOptional(),
  options: z
    .union([z.object({}), z.string(), z.array(z.string()), z.array(z.object({}))])
    .nullable()
    .exactOptional(),
})

export type MispSettingSchema = z.infer<typeof MispSettingSchema>

export const WorkerSchema = z.object({
  pid: z
    .int()
    .meta({ examples: [1233] })
    .exactOptional(),
  user: z
    .string()
    .meta({ examples: ['www-data'] })
    .exactOptional(),
  alive: z.boolean().exactOptional(),
  correct_user: z.boolean().exactOptional(),
  ok: z.boolean().exactOptional(),
})

export type WorkerSchema = z.infer<typeof WorkerSchema>

export const WorkersStatusSchema = z.object({
  ok: z.boolean().exactOptional(),
  workers: z.array(WorkerSchema).exactOptional(),
  jobCount: z
    .int()
    .nullable()
    .meta({ examples: [0] })
    .exactOptional(),
})

export type WorkersStatusSchema = z.infer<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = z.object({
  input: z
    .string()
    .meta({
      examples: ['cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1'],
    })
    .exactOptional(),
  output: z.array(z.string().meta({ examples: ['Updated 1 path from the index'] })).exactOptional(),
  status: z
    .int()
    .meta({ examples: [0] })
    .exactOptional(),
})

export type UpdateServerResultItemSchema = z.infer<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type WarninglistIdSchema = z.infer<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  value: z
    .string()
    .meta({ examples: ['10.128.0.0/24'] })
    .exactOptional(),
  warninglist_id: WarninglistIdSchema.exactOptional(),
})

export type WarninglistEntrySchema = z.infer<typeof WarninglistEntrySchema>

export const WarninglistSchema = z.object({
  id: WarninglistIdSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['List of known domains to know external IP'] })
    .exactOptional(),
  type: z
    .enum(['cidr', 'hostname', 'substring', 'string', 'regex'])
    .meta({ examples: ['cidr'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  version: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['10'] })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  warninglist_entry_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  valid_attributes: z
    .string()
    .meta({
      description: 'List of comma separated warninglist types.',
      examples: ['domain, hostname, domain|ip, uri, url'],
    })
    .exactOptional(),
  WarninglistEntry: z.array(WarninglistEntrySchema).exactOptional(),
})

export type WarninglistSchema = z.infer<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = z.union([
  WarninglistIdSchema,
  z.array(WarninglistIdSchema),
])

export type WarninglistsIdFilterSchema = z.infer<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = z.union([
  z.string().meta({ examples: ['%search term%'] }),
  z.array(z.string().meta({ examples: ['%search term%'] })),
])

export type WarninglistsNameFilterSchema = z.infer<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['3'] })

export type NoticelistIdSchema = z.infer<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = z.object({
  id: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  noticelist_id: NoticelistIdSchema.exactOptional(),
  data: z
    .object({
      scope: z.array(z.string().meta({ examples: ['attribute'] })).exactOptional(),
      field: z.array(z.string().meta({ examples: ['category'] })).exactOptional(),
      value: z.array(z.string().meta({ examples: ['Person'] })).exactOptional(),
      tags: z.array(TagNameSchema).exactOptional(),
      message: z
        .object({
          en: z
            .string()
            .meta({
              examples: [
                'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type NoticelistEntrySchema = z.infer<typeof NoticelistEntrySchema>

export const NoticelistSchema = z.object({
  id: NoticelistIdSchema.exactOptional(),
  name: z
    .string()
    .meta({ examples: ['List of known domains to know external IP'] })
    .exactOptional(),
  type: z
    .enum(['cidr', 'hostname', 'substring', 'string', 'regex'])
    .meta({ examples: ['cidr'] })
    .exactOptional(),
  description: z.string().exactOptional(),
  version: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['10'] })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  warninglist_entry_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['1234'] })
    .exactOptional(),
  valid_attributes: z
    .string()
    .meta({
      description: 'List of comma separated warninglist types.',
      examples: ['domain, hostname, domain|ip, uri, url'],
    })
    .exactOptional(),
  NoticelistEntry: z.array(NoticelistEntrySchema).exactOptional(),
})

export type NoticelistSchema = z.infer<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupServerIdSchema = z.infer<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupOrganisationIdSchema = z.infer<typeof SharingGroupOrganisationIdSchema>

export const SharingGroupNameSchema = z
  .string()
  .max(255)
  .meta({ examples: ['Banking Sharing Group'] })

export type SharingGroupNameSchema = z.infer<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = z
  .string()
  .max(65535)
  .meta({ examples: ['Banking Institutions of X Sharing Group'] })

export type SharingGroupDescriptionSchema = z.infer<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = z.string().max(65535)

export type SharingGroupReleasabilitySchema = z.infer<typeof SharingGroupReleasabilitySchema>

export const SharingGroupBlueprintIdSchema = z
  .string()
  .regex(/^\d+$|^$/)
  .max(10)
  .nullable()
  .meta({ examples: ['1'] })

export type SharingGroupBlueprintIdSchema = z.infer<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = z.object({
  uuid: UUIDSchema.exactOptional(),
  name: SharingGroupNameSchema.exactOptional(),
  description: SharingGroupDescriptionSchema.exactOptional(),
  releasability: SharingGroupReleasabilitySchema.exactOptional(),
  local: z.boolean().exactOptional(),
  active: z.boolean().exactOptional(),
  org_count: z
    .string()
    .regex(/^\d+$/)
    .meta({ examples: ['6'] })
    .exactOptional(),
})

export type SlimSharingGroupNoIdSchema = z.infer<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = z.intersection(
  z.object({ id: SharingGroupIdSchema.exactOptional() }),
  SlimSharingGroupNoIdSchema,
)

export type SlimSharingGroupSchema = z.infer<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = z.intersection(
  SlimSharingGroupNoIdSchema,
  z.object({
    organisation_uuid: UUIDSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    sync_user_id: UserIdSchema.exactOptional(),
    created: z.iso.datetime({ offset: true }).exactOptional(),
    modified: z.iso.datetime({ offset: true }).exactOptional(),
    roaming: z.boolean().exactOptional(),
  }),
)

export type SharingGroupNoIdSchema = z.infer<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = z.intersection(
  z.object({ id: SharingGroupIdSchema.exactOptional() }),
  SharingGroupNoIdSchema,
)

export type SharingGroupSchema = z.infer<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = z.object({
  id: SharingGroupOrganisationIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  extend: z.boolean().exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
    })
    .exactOptional(),
})

export type SharingGroupOrganisationSchema = z.infer<typeof SharingGroupOrganisationSchema>

export const SharingGroupServerSchema = z.object({
  all_orgs: z.boolean().exactOptional(),
  server_id: ServerIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  Server: z
    .object({ id: ServerIdSchema.exactOptional(), name: ServerNameSchema.exactOptional() })
    .exactOptional(),
})

export type SharingGroupServerSchema = z.infer<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = z.object({
  SharingGroup: SlimSharingGroupSchema.exactOptional(),
  Organisation: z
    .object({
      id: OrganisationIdSchema.exactOptional(),
      name: OrganisationNameSchema.exactOptional(),
      uuid: UUIDSchema.exactOptional(),
    })
    .exactOptional(),
  SharingGroupOrg: z.array(SharingGroupOrganisationSchema).exactOptional(),
  SharingGroupServer: z.array(SharingGroupServerSchema).exactOptional(),
  editable: z.boolean().exactOptional(),
  deletable: z.boolean().exactOptional(),
})

export type SharingGroupListItemSchema = z.infer<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = z.object({
  name: z.string().exactOptional(),
  rules: z
    .string()
    .meta({
      description:
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      examples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    })
    .exactOptional(),
})

export type SharingGroupBlueprintEditSchema = z.infer<typeof SharingGroupBlueprintEditSchema>

export const SharingGroupBlueprintAddSchema = z.object({
  SharingGroupBlueprint: z
    .intersection(
      SharingGroupBlueprintEditSchema,
      z.object({ sharing_group_id: SharingGroupIntIdSchema.exactOptional() }),
    )
    .exactOptional(),
})

export type SharingGroupBlueprintAddSchema = z.infer<typeof SharingGroupBlueprintAddSchema>

export const FullSharingGroupBlueprintSchema = z.object({
  id: SharingGroupBlueprintIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  name: z.string().exactOptional(),
  timestamp: TimestampSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  org_id: OrganisationIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
  rules: z
    .string()
    .meta({
      examples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    })
    .exactOptional(),
})

export type FullSharingGroupBlueprintSchema = z.infer<typeof FullSharingGroupBlueprintSchema>

export const LogActionTypeSchema = z.enum([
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

export type LogActionTypeSchema = z.infer<typeof LogActionTypeSchema>

export const LogIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type LogIdSchema = z.infer<typeof LogIdSchema>

export const LogTitleSchema = z
  .string()
  .meta({ examples: ['Attribute (448272) from Event (1): Other/text foo'] })

export type LogTitleSchema = z.infer<typeof LogTitleSchema>

export const LogChangeSchema = z.string().meta({ examples: ['name () => (ORGNAME)'] })

export type LogChangeSchema = z.infer<typeof LogChangeSchema>

export const LogDescriptionSchema = z
  .string()
  .meta({ examples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'] })

export type LogDescriptionSchema = z.infer<typeof LogDescriptionSchema>

export const ModelNameSchema = z.enum([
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

export type ModelNameSchema = z.infer<typeof ModelNameSchema>

export const ModelIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type ModelIdSchema = z.infer<typeof ModelIdSchema>

export const LogSchema = z.object({
  id: LogIdSchema.exactOptional(),
  title: LogTitleSchema.exactOptional(),
  created: z.iso.datetime({ offset: true }).exactOptional(),
  model: ModelNameSchema.exactOptional(),
  model_id: ModelIdSchema.exactOptional(),
  action: LogActionTypeSchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  change: LogChangeSchema.exactOptional(),
  email: z.email().exactOptional(),
  org: OrganisationNameSchema.exactOptional(),
  description: LogDescriptionSchema.exactOptional(),
  ip: z
    .string()
    .meta({ examples: ['10.0.0.10'] })
    .exactOptional(),
})

export type LogSchema = z.infer<typeof LogSchema>

export const EnrichModulesListSchema = z.strictObject({
  reversedns: z.boolean().exactOptional(),
  sigma_syntax_validator: z.boolean().exactOptional(),
  ods_enrich: z.boolean().exactOptional(),
  recordedfuture: z.boolean().exactOptional(),
  eupi: z.boolean().exactOptional(),
  docx_enrich: z.boolean().exactOptional(),
  passivetotal: z.boolean().exactOptional(),
  abuseipdb: z.boolean().exactOptional(),
  ransomcoindb: z.boolean().exactOptional(),
  domaintools: z.boolean().exactOptional(),
  crowdstrike_falcon: z.boolean().exactOptional(),
  google_safe_browsing: z.boolean().exactOptional(),
  geoip_country: z.boolean().exactOptional(),
  joesandbox_query: z.boolean().exactOptional(),
  crowdsec: z.boolean().exactOptional(),
  geoip_asn: z.boolean().exactOptional(),
  rbl: z.boolean().exactOptional(),
  yeti: z.boolean().exactOptional(),
  ocr_enrich: z.boolean().exactOptional(),
  onyphe: z.boolean().exactOptional(),
  odt_enrich: z.boolean().exactOptional(),
  socialscan: z.boolean().exactOptional(),
  sophoslabs_intelix: z.boolean().exactOptional(),
  mmdb_lookup: z.boolean().exactOptional(),
  vmray_submit: z.boolean().exactOptional(),
  trustar_enrich: z.boolean().exactOptional(),
  ipinfo: z.boolean().exactOptional(),
  backscatter_io: z.boolean().exactOptional(),
  ipasn: z.boolean().exactOptional(),
  urlscan: z.boolean().exactOptional(),
  threatcrowd: z.boolean().exactOptional(),
  html_to_markdown: z.boolean().exactOptional(),
  yara_query: z.boolean().exactOptional(),
  sigma_queries: z.boolean().exactOptional(),
  xforceexchange: z.boolean().exactOptional(),
  whois: z.boolean().exactOptional(),
  pdf_enrich: z.boolean().exactOptional(),
  threatfox: z.boolean().exactOptional(),
  clamav: z.boolean().exactOptional(),
  vmware_nsx: z.boolean().exactOptional(),
  'sigmf-expand': z.boolean().exactOptional(),
  urlhaus: z.boolean().exactOptional(),
  stix2_pattern_syntax_validator: z.boolean().exactOptional(),
  censys_enrich: z.boolean().exactOptional(),
  variotdbs: z.boolean().exactOptional(),
  joesandbox_submit: z.boolean().exactOptional(),
  virustotal_public: z.boolean().exactOptional(),
  macaddress_io: z.boolean().exactOptional(),
  mcafee_insights_enrich: z.boolean().exactOptional(),
  countrycode: z.boolean().exactOptional(),
  shodan: z.boolean().exactOptional(),
  dnsdb_query: z.boolean().exactOptional(),
  greynoise: z.boolean().exactOptional(),
  xlsx_enrich: z.boolean().exactOptional(),
  lastline_submit: z.boolean().exactOptional(),
  assemblyline_submit: z.boolean().exactOptional(),
  hashlookup: z.boolean().exactOptional(),
  apivoid: z.boolean().exactOptional(),
  lastline_query: z.boolean().exactOptional(),
  eql: z.boolean().exactOptional(),
  cuckoo_submit: z.boolean().exactOptional(),
  hyasinsight: z.boolean().exactOptional(),
  assemblyline_query: z.boolean().exactOptional(),
  circl_passivedns: z.boolean().exactOptional(),
  securitytrails: z.boolean().exactOptional(),
  hashdd: z.boolean().exactOptional(),
  geoip_city: z.boolean().exactOptional(),
  qrcode: z.boolean().exactOptional(),
  sourcecache: z.boolean().exactOptional(),
  threatminer: z.boolean().exactOptional(),
  cytomic_orion: z.boolean().exactOptional(),
  iprep: z.boolean().exactOptional(),
  qintel_qsentry: z.boolean().exactOptional(),
  wiki: z.boolean().exactOptional(),
  cve: z.boolean().exactOptional(),
  btc_scam_check: z.boolean().exactOptional(),
  whoisfreaks: z.boolean().exactOptional(),
  google_search: z.boolean().exactOptional(),
  malwarebazaar: z.boolean().exactOptional(),
  intel471: z.boolean().exactOptional(),
  btc_steroids: z.boolean().exactOptional(),
  mwdb: z.boolean().exactOptional(),
  dbl_spamhaus: z.boolean().exactOptional(),
  onyphe_full: z.boolean().exactOptional(),
  ipqs_fraud_and_risk_scoring: z.boolean().exactOptional(),
  farsight_passivedns: z.boolean().exactOptional(),
  cve_advanced: z.boolean().exactOptional(),
  cpe: z.boolean().exactOptional(),
  'passive-ssh': z.boolean().exactOptional(),
  vulners: z.boolean().exactOptional(),
  yara_syntax_validator: z.boolean().exactOptional(),
  jinja_template_rendering: z.boolean().exactOptional(),
  virustotal: z.boolean().exactOptional(),
  macvendors: z.boolean().exactOptional(),
  vulndb: z.boolean().exactOptional(),
  circl_passivessl: z.boolean().exactOptional(),
  dns: z.boolean().exactOptional(),
  otx: z.boolean().exactOptional(),
  bgpranking: z.boolean().exactOptional(),
  extract_url_components: z.boolean().exactOptional(),
  'intelmq_eventdb.experimental': z.boolean().exactOptional(),
  apiosintds: z.boolean().exactOptional(),
  pptx_enrich: z.boolean().exactOptional(),
  hibp: z.boolean().exactOptional(),
})

export type EnrichModulesListSchema = z.infer<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = z
  .string()
  .regex(/^\d+$/)
  .meta({ examples: ['1581984000000000'] })

export type MicroTimestampSchema = z.infer<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = z
  .boolean()
  .meta({
    description:
      'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
  })

export type ExtendingRestSearchFlagSchema = z.infer<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = z
  .boolean()
  .meta({
    description:
      'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
  })

export type ExtendedRestSearchFlagSchema = z.infer<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = z.union([z.literal(0), z.literal(1)]).default(0)

export type LocalSchema = z.infer<typeof LocalSchema>

export const IsReadOnlySchema = z.boolean()

export type IsReadOnlySchema = z.infer<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = z
  .string()
  .nullable()
  .meta({ description: 'Field to be used to sort the result', examples: ['timestamp'] })

export type SortSearchFieldSchema = z.infer<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = z
  .enum(['asc', 'desc'])
  .nullable()
  .default('asc')
  .meta({ description: 'Sort direction of the result' })

export type DirectionSearchFieldSchema = z.infer<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = z
  .array(DateRestSearchFilterSchema)
  .length(2)
  .meta({ description: 'Interval described by two dates' })

export type DateIntervalRestSearchFilterSchema = z.infer<typeof DateIntervalRestSearchFilterSchema>

export const ExcludeLocalTagsRestSearchFilterSchema = z
  .boolean()
  .nullable()
  .meta({ description: 'Exclude local tags from the export' })

export type ExcludeLocalTagsRestSearchFilterSchema = z.infer<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilterSchema = z.infer<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = z
  .enum([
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
  ])
  .meta({ description: 'Format of the response payload' })

export type EventsRestSearchReturnFormatSchema = z.infer<typeof EventsRestSearchReturnFormatSchema>

export const AuthKeyIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type AuthKeyIdSchema = z.infer<typeof AuthKeyIdSchema>

export const AuthKeySchema = z.object({
  id: AuthKeyIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  authkey_start: z.string().max(4).exactOptional(),
  authkey_end: z.string().max(4).exactOptional(),
  created: TimestampSchema.exactOptional(),
  expiration: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ examples: ['1970-01-01 00:00:00'] })
    .exactOptional(),
  read_only: IsReadOnlySchema.exactOptional(),
  user_id: UserIdSchema.exactOptional(),
  comment: z.string().exactOptional(),
  allowed_ips: z
    .array(z.string().meta({ description: 'IP address', examples: ['127.0.0.1'] }))
    .nullable()
    .exactOptional(),
  last_used: NullableTimestampSchema.exactOptional(),
})

export type AuthKeySchema = z.infer<typeof AuthKeySchema>

export const ApiErrorSchema = z.object({
  name: z.string(),
  message: z.string(),
  url: z.string().meta({ examples: ['/attributes'] }),
})

export type ApiErrorSchema = z.infer<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = z.object({
  name: z
    .string()
    .meta({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  message: z
    .string()
    .meta({
      examples: [
        'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
      ],
    }),
  url: z.string().meta({ examples: ['/attributes'] }),
})

export type UnauthorizedApiErrorSchema = z.infer<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = z.object({
  name: z.string().meta({ examples: ['Invalid attribute'] }),
  message: z.string().meta({ examples: ['Invalid attribute'] }),
  url: z.string().meta({ examples: ['/attributes/1234'] }),
})

export type NotFoundApiErrorSchema = z.infer<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = z.object({
  name: z.string().meta({ examples: ['Invalid user'] }),
  message: z.string().meta({ examples: ['Invalid user'] }),
  url: z.string().meta({ examples: ['/users/totp_delete/1'] }),
})

export type NotFoundUserTotpDeleteErrorSchema = z.infer<typeof NotFoundUserTotpDeleteErrorSchema>

export const CollectionIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type CollectionIdSchema = z.infer<typeof CollectionIdSchema>

export const CollectionElementIdSchema = z
  .string()
  .regex(/^\d+$/)
  .max(10)
  .meta({ examples: ['12345'] })

export type CollectionElementIdSchema = z.infer<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = z.enum([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionTypeSchema = z.infer<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = z
  .string()
  .max(16777215)
  .meta({ examples: ['This is a dummy description, for a collection about Aiur.'] })

export type CollectionDescriptionSchema = z.infer<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = z.object({
  type: CollectionTypeSchema.exactOptional(),
  name: z
    .string()
    .max(191)
    .meta({ examples: ['APT Campaign Collection'] })
    .exactOptional(),
  description: CollectionDescriptionSchema.exactOptional(),
  distribution: DistributionLevelIdSchema.exactOptional(),
  sharing_group_id: SharingGroupIdSchema.exactOptional(),
})

export type BaseCollectionSchema = z.infer<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = z.intersection(
  z.object({
    id: CollectionIdSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    created: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    modified: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    user_id: UserIdSchema.exactOptional(),
  }),
  BaseCollectionSchema,
)

export type CollectionAddEditSchema = z.infer<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = z.intersection(
  z.object({
    id: CollectionIdSchema.exactOptional(),
    org_id: OrganisationIdSchema.exactOptional(),
    orgc_id: OrganisationIdSchema.exactOptional(),
    uuid: UUIDSchema.exactOptional(),
    created: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    modified: z
      .string()
      .meta({ examples: ['2024-03-19 11:10:24'] })
      .exactOptional(),
    Org: EventOrganisationSchema.exactOptional(),
    Orgc: EventOrganisationSchema.exactOptional(),
  }),
  BaseCollectionSchema,
)

export type CollectionFullNoElementsSchema = z.infer<typeof CollectionFullNoElementsSchema>

export const CollectionElementDescriptionSchema = z
  .string()
  .max(16777215)
  .meta({ examples: ['This is a dummy description, for a collection element.'] })

export type CollectionElementDescriptionSchema = z.infer<typeof CollectionElementDescriptionSchema>

export const CollectionElementSchema = z.object({
  id: CollectionElementIdSchema.exactOptional(),
  uuid: UUIDSchema.exactOptional(),
  collection_id: CollectionIdSchema.exactOptional(),
  element_uuid: UUIDSchema.exactOptional(),
  element_type: z.enum(['Event', 'GalaxyCluster']).exactOptional(),
  description: CollectionElementDescriptionSchema.exactOptional(),
})

export type CollectionElementSchema = z.infer<typeof CollectionElementSchema>

export const CollectionElementListSchema = z.array(CollectionElementSchema)

export type CollectionElementListSchema = z.infer<typeof CollectionElementListSchema>

export const CollectionFullSchema = z.intersection(
  z.object({ CollectionElement: CollectionElementListSchema.exactOptional() }),
  CollectionFullNoElementsSchema,
)

export type CollectionFullSchema = z.infer<typeof CollectionFullSchema>
