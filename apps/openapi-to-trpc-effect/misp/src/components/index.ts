import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'

export const AnalystDataIDSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AnalystDataIDSchema = Schema.Schema.Type<typeof AnalystDataIDSchema>

export const AnalystDataTypeSchema = Schema.Literals(['Note', 'Opinion', 'Relationship'])

export type AnalystDataTypeSchema = Schema.Schema.Type<typeof AnalystDataTypeSchema>

export const AnalystObjectTypeSchema = Schema.Literals([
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

export type AnalystObjectTypeSchema = Schema.Schema.Type<typeof AnalystObjectTypeSchema>

export const AnalystDataAuthorsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['john.doe@admin.test'],
})

export type AnalystDataAuthorsSchema = Schema.Schema.Type<typeof AnalystDataAuthorsSchema>

export const AnalystNoteNoteSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Provide more context'],
})

export type AnalystNoteNoteSchema = Schema.Schema.Type<typeof AnalystNoteNoteSchema>

export const AnalystNoteLanguageSchema = Schema.String.annotate({
  description: 'RFC5646 Language code',
  jsonSchemaExamples: ['fr-BE'],
})

export type AnalystNoteLanguageSchema = Schema.Schema.Type<typeof AnalystNoteLanguageSchema>

export const AnalystNoteOpinionSchema = Schema.Number.check(
  Schema.isInt32(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100),
).annotate({
  description:
    'The opinion expressed on a scale from 0 to 100 where values < 50 are negatives, 50 is neutral and values > 50 are positives',
  jsonSchemaExamples: [70],
})

export type AnalystNoteOpinionSchema = Schema.Schema.Type<typeof AnalystNoteOpinionSchema>

export const UUIDSchema = Schema.String.check(Schema.isUUID()).annotate({
  jsonSchemaExamples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'],
})

export type UUIDSchema = Schema.Schema.Type<typeof UUIDSchema>

export const DistributionLevelIdSchema = Schema.Literals(['0', '1', '2', '3', '4', '5']).annotate({
  description:
    'Who will be able to see this event once it becomes published and eventually when it becomes pulled:\n  * `0` - Your organization only\n  * `1` - This community only\n  * `2` - Connected communities\n  * `3` - All communities\n  * `4` - Sharing group\n  * `5` - Inherit Event\n',
  jsonSchemaExamples: ['4'],
})

export type DistributionLevelIdSchema = Schema.Schema.Type<typeof DistributionLevelIdSchema>

export const SharingGroupIntIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupIntIdSchema = Schema.Schema.Type<typeof SharingGroupIntIdSchema>

export const SharingGroupUuidIdSchema = Schema.NullOr(Schema.String.check(Schema.isUUID()))

export type SharingGroupUuidIdSchema = Schema.Schema.Type<typeof SharingGroupUuidIdSchema>

export const SharingGroupIdSchema = Schema.Union([
  SharingGroupIntIdSchema,
  SharingGroupUuidIdSchema,
])

export type SharingGroupIdSchema = Schema.Schema.Type<typeof SharingGroupIdSchema>

export const IsLockedSchema = Schema.Boolean

export type IsLockedSchema = Schema.Schema.Type<typeof IsLockedSchema>

export const AnalystDataSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  object_uuid: Schema.optionalKey(UUIDSchema),
  object_type: Schema.optionalKey(AnalystObjectTypeSchema),
  authors: Schema.optionalKey(AnalystDataAuthorsSchema),
  org_uuid: Schema.optionalKey(UUIDSchema),
  orgc_uuid: Schema.optionalKey(UUIDSchema),
  created: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
  ),
  modified: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
  ),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  locked: Schema.optionalKey(IsLockedSchema),
})

export type AnalystDataSchema = Schema.Schema.Type<typeof AnalystDataSchema>

export const AnalystNoteSchema = (() => {
  const M0 = Schema.Struct({
    note: Schema.optionalKey(AnalystNoteNoteSchema),
    language: Schema.optionalKey(AnalystNoteLanguageSchema),
    note_type_name: Schema.optionalKey(Schema.Literal('Note')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystNoteSchema = Schema.Schema.Type<typeof AnalystNoteSchema>

export const AnalystOpinionSchema = (() => {
  const M0 = Schema.Struct({
    comment: Schema.optionalKey(AnalystNoteNoteSchema),
    opinion: Schema.optionalKey(AnalystNoteOpinionSchema),
    note_type_name: Schema.optionalKey(Schema.Literal('Opinion')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystOpinionSchema = Schema.Schema.Type<typeof AnalystOpinionSchema>

export const AnalystRelationshipSchema = (() => {
  const M0 = Schema.Struct({
    related_object_uuid: Schema.optionalKey(UUIDSchema),
    related_object_type: Schema.optionalKey(AnalystObjectTypeSchema),
    relationship_type: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['related-to'] }),
    ),
    note_type_name: Schema.optionalKey(Schema.Literal('Relationship')),
  })
  const M1 = AnalystDataSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AnalystRelationshipSchema = Schema.Schema.Type<typeof AnalystRelationshipSchema>

export const MinimalAnalystDataSchema = Schema.Struct({
  Note: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  Opinion: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  Relationship: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
}).annotate({ description: 'Minimal Analyst Data (notes, opinions and relationships).' })

export type MinimalAnalystDataSchema = Schema.Schema.Type<typeof MinimalAnalystDataSchema>

export const MinimalAnalystDataEmptySchema = Schema.Array(Schema.Struct({}))
  .check(Schema.isMaxLength(0))
  .annotate({ description: 'Minimal Analyst Data' })

export type MinimalAnalystDataEmptySchema = Schema.Schema.Type<typeof MinimalAnalystDataEmptySchema>

export const AttributeIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AttributeIdSchema = Schema.Schema.Type<typeof AttributeIdSchema>

export const AttributeTypeSchema = Schema.Literals([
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

export type AttributeTypeSchema = Schema.Schema.Type<typeof AttributeTypeSchema>

export const AttributeValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 131071, {
    expected: 'a string of at most 131071 characters',
  }),
).annotate({ jsonSchemaExamples: ['127.0.0.1'] })

export type AttributeValueSchema = Schema.Schema.Type<typeof AttributeValueSchema>

export const AttributeCategorySchema = Schema.Literals([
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

export type AttributeCategorySchema = Schema.Schema.Type<typeof AttributeCategorySchema>

export const AttributeCommentSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['logged source ip'] })

export type AttributeCommentSchema = Schema.Schema.Type<typeof AttributeCommentSchema>

export const AttributeEventUUIDSchema = UUIDSchema

export type AttributeEventUUIDSchema = Schema.Schema.Type<typeof AttributeEventUUIDSchema>

export const AttributeAttachmentSchema = Schema.String.annotate({
  description: 'base64 representation of the attachment',
})

export type AttributeAttachmentSchema = Schema.Schema.Type<typeof AttributeAttachmentSchema>

export const EventIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventIdSchema = Schema.Schema.Type<typeof EventIdSchema>

export const ObjectIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ObjectIdSchema = Schema.Schema.Type<typeof ObjectIdSchema>

export const NullableObjectRelationSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['sensor'] })

export type NullableObjectRelationSchema = Schema.Schema.Type<typeof NullableObjectRelationSchema>

export const ToIDSSchema = Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true)))

export type ToIDSSchema = Schema.Schema.Type<typeof ToIDSSchema>

export const NullableTimestampSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$|^$/)),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed('0')))
  .annotate({ jsonSchemaExamples: ['1617875568'] })

export type NullableTimestampSchema = Schema.Schema.Type<typeof NullableTimestampSchema>

export const SoftDeletedFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type SoftDeletedFlagSchema = Schema.Schema.Type<typeof SoftDeletedFlagSchema>

export const DisableCorrelationFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type DisableCorrelationFlagSchema = Schema.Schema.Type<typeof DisableCorrelationFlagSchema>

export const NullableMicroTimestampSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$|^$/)),
)
  .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
  .annotate({ jsonSchemaExamples: ['1581984000000000'] })

export type NullableMicroTimestampSchema = Schema.Schema.Type<typeof NullableMicroTimestampSchema>

export const TagIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagIdSchema = Schema.Schema.Type<typeof TagIdSchema>

export const TagNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['tlp:white'] })

export type TagNameSchema = Schema.Schema.Type<typeof TagNameSchema>

export const TagColourSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 7, {
    expected: 'a string of at most 7 characters',
  }),
).annotate({ jsonSchemaExamples: ['#ffffff'] })

export type TagColourSchema = Schema.Schema.Type<typeof TagColourSchema>

export const IsExportableSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
)

export type IsExportableSchema = Schema.Schema.Type<typeof IsExportableSchema>

export const OrganisationIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type OrganisationIdSchema = Schema.Schema.Type<typeof OrganisationIdSchema>

export const UserIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type UserIdSchema = Schema.Schema.Type<typeof UserIdSchema>

export const HideTagFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type HideTagFlagSchema = Schema.Schema.Type<typeof HideTagFlagSchema>

export const TagNumericalValueSchema = Schema.NullOr(
  Schema.String.check(Schema.isPattern(/^\d+$/)),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagNumericalValueSchema = Schema.Schema.Type<typeof TagNumericalValueSchema>

export const IsGalaxySchema = Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true)))

export type IsGalaxySchema = Schema.Schema.Type<typeof IsGalaxySchema>

export const IsCustomGalaxySchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(true)),
)

export type IsCustomGalaxySchema = Schema.Schema.Type<typeof IsCustomGalaxySchema>

export const IsInheritedSchema = Schema.Number.check(Schema.isInt32()).pipe(
  Schema.withDecodingDefault(Effect.succeed(1)),
)

export type IsInheritedSchema = Schema.Schema.Type<typeof IsInheritedSchema>

export const TagNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(TagNameSchema),
  colour: Schema.optionalKey(TagColourSchema),
  exportable: Schema.optionalKey(IsExportableSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  hide_tag: Schema.optionalKey(HideTagFlagSchema),
  numerical_value: Schema.optionalKey(TagNumericalValueSchema),
  is_galaxy: Schema.optionalKey(IsGalaxySchema),
  is_custom_galaxy: Schema.optionalKey(IsCustomGalaxySchema),
  inherited: Schema.optionalKey(IsInheritedSchema),
})

export type TagNoIdSchema = Schema.Schema.Type<typeof TagNoIdSchema>

export const TagSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(TagIdSchema) })
  const M1 = TagNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A tag is a simple method to classify an event with a simple string. The tag name can be freely chosen. The tag name can be also chosen from a fixed machine-tag vocabulary called MISP taxonomies',
})

export type TagSchema = Schema.Schema.Type<typeof TagSchema>

export const GalaxyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyIdSchema = Schema.Schema.Type<typeof GalaxyIdSchema>

export const GalaxyNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Ransomware'] })

export type GalaxyNameSchema = Schema.Schema.Type<typeof GalaxyNameSchema>

export const GalaxyTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ransomware'] })

export type GalaxyTypeSchema = Schema.Schema.Type<typeof GalaxyTypeSchema>

export const GalaxyDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Ransomware galaxy based on ...'] })

export type GalaxyDescriptionSchema = Schema.Schema.Type<typeof GalaxyDescriptionSchema>

export const GalaxyVersionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['1'] })

export type GalaxyVersionSchema = Schema.Schema.Type<typeof GalaxyVersionSchema>

export const IconSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['globe'] })

export type IconSchema = Schema.Schema.Type<typeof IconSchema>

export const GalaxyNamespaceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['misp'] })

export type GalaxyNamespaceSchema = Schema.Schema.Type<typeof GalaxyNamespaceSchema>

export const GalaxySchema = Schema.Struct({
  id: Schema.optionalKey(GalaxyIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(GalaxyNameSchema),
  type: Schema.optionalKey(GalaxyTypeSchema),
  description: Schema.optionalKey(GalaxyDescriptionSchema),
  version: Schema.optionalKey(GalaxyVersionSchema),
  icon: Schema.optionalKey(IconSchema),
  namespace: Schema.optionalKey(GalaxyNamespaceSchema),
  kill_chain_order: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      jsonSchemaExamples: [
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
})

export type GalaxySchema = Schema.Schema.Type<typeof GalaxySchema>

export const AttributeNoIdSchema = Schema.Struct({
  event_id: Schema.optionalKey(EventIdSchema),
  object_id: Schema.optionalKey(ObjectIdSchema),
  object_relation: Schema.optionalKey(NullableObjectRelationSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  to_ids: Schema.optionalKey(ToIDSSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  comment: Schema.optionalKey(AttributeCommentSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
  first_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  last_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  Tag: Schema.optionalKey(Schema.Array(TagSchema)),
  Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
})

export type AttributeNoIdSchema = Schema.Schema.Type<typeof AttributeNoIdSchema>

export const AttributeSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(AttributeIdSchema) })
  const M1 = AttributeNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttributeSchema = Schema.Schema.Type<typeof AttributeSchema>

export const DecayingModelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Phishing model'] }),
  ),
})

export type DecayingModelSchema = Schema.Schema.Type<typeof DecayingModelSchema>

export const DecayingModelParametersSchema = Schema.Struct({
  lifetime: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [3] }),
  ),
  decay_speed: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [2.3] }),
  ),
  threshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [30] }),
  ),
  default_base_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [80] }),
  ),
  base_score_config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          'estimative-language:confidence-in-analytic-judgment': 0.25,
          'estimative-language:likelihood-probability': 0.25,
          'phishing:psychological-acceptability': 0.25,
          'phishing:state': 0.2,
        },
      ],
    }),
  ),
})

export type DecayingModelParametersSchema = Schema.Schema.Type<typeof DecayingModelParametersSchema>

export const FullDecayingModelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Phishing model'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 65535, {
        expected: 'a string of at most 65535 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['Simple model to rapidly decay phishing website.'] }),
  ),
  parameters: Schema.optionalKey(DecayingModelParametersSchema),
  attribute_types: Schema.optionalKey(Schema.Array(AttributeTypeSchema)),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  all_orgs: Schema.optionalKey(Schema.Boolean),
  ref: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ jsonSchemaExamples: ['https://arxiv.org/abs/1902.03914'] }),
    ),
  ),
  formula: Schema.optionalKey(Schema.Literal('Polynomial')),
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2'] })),
  default: Schema.optionalKey(Schema.Boolean),
  isEditable: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Present if the `includeFullModel` flag was set to *true* in the rest search request',
})

export type FullDecayingModelSchema = Schema.Schema.Type<typeof FullDecayingModelSchema>

export const DecayScoreSchema = Schema.Struct({
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [10.5] }),
  ),
  base_score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [80] }),
  ),
  decayed: Schema.optionalKey(Schema.Boolean),
  DecayingModel: Schema.optionalKey(Schema.Union([DecayingModelSchema, FullDecayingModelSchema])),
})

export type DecayScoreSchema = Schema.Schema.Type<typeof DecayScoreSchema>

export const DecayScoreListSchema = Schema.Array(DecayScoreSchema)

export type DecayScoreListSchema = Schema.Schema.Type<typeof DecayScoreListSchema>

export const ExtendedAttributeSchema = (() => {
  const M0 = AttributeSchema
  const M1 = Schema.Struct({
    data: Schema.optionalKey(AttributeAttachmentSchema),
    event_uuid: Schema.optionalKey(UUIDSchema),
    decay_score: Schema.optionalKey(DecayScoreListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedAttributeSchema = Schema.Schema.Type<typeof ExtendedAttributeSchema>

export const AttributeListSchema = Schema.Array(AttributeSchema)

export type AttributeListSchema = Schema.Schema.Type<typeof AttributeListSchema>

export const EventInfoSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['logged source ip'] })

export type EventInfoSchema = Schema.Schema.Type<typeof EventInfoSchema>

export const PublishedFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
)

export type PublishedFlagSchema = Schema.Schema.Type<typeof PublishedFlagSchema>

export const AnalysisLevelIdSchema = Schema.Literals(['0', '1', '2']).annotate({
  description:
    'Represents the analysis maturity level.\n  * `0` - Initial\n  * `1` - Ongoing\n  * `2` - Complete\n',
})

export type AnalysisLevelIdSchema = Schema.Schema.Type<typeof AnalysisLevelIdSchema>

export const EventAttributeCountSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['321'],
})

export type EventAttributeCountSchema = Schema.Schema.Type<typeof EventAttributeCountSchema>

export const EventProposalEmailLockSchema = Schema.Boolean

export type EventProposalEmailLockSchema = Schema.Schema.Type<typeof EventProposalEmailLockSchema>

export const ThreatLevelIdSchema = Schema.Literals(['1', '2', '3', '4']).annotate({
  description:
    'Represents the threat level.\n  * `1` - High\n  * `2` - Medium\n  * `3` - Low\n  * `4` - Undefined\n',
})

export type ThreatLevelIdSchema = Schema.Schema.Type<typeof ThreatLevelIdSchema>

export const TimestampSchema = Schema.String.check(Schema.isPattern(/^\d+$/))
  .pipe(Schema.withDecodingDefault(Effect.succeed('0')))
  .annotate({ jsonSchemaExamples: ['1617875568'] })

export type TimestampSchema = Schema.Schema.Type<typeof TimestampSchema>

export const ExtendsUUIDSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 36, {
      expected: 'a string of at most 36 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['c99506a6-1255-4b71-afa5-7b8ba48c3b1b'] })

export type ExtendsUUIDSchema = Schema.Schema.Type<typeof ExtendsUUIDSchema>

export const EventNoIdSchema = Schema.Struct({
  org_id: Schema.optionalKey(OrganisationIdSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  info: Schema.optionalKey(EventInfoSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  date: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1991-01-15'] })),
  published: Schema.optionalKey(PublishedFlagSchema),
  analysis: Schema.optionalKey(AnalysisLevelIdSchema),
  attribute_count: Schema.optionalKey(EventAttributeCountSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  proposal_email_lock: Schema.optionalKey(EventProposalEmailLockSchema),
  locked: Schema.optionalKey(IsLockedSchema),
  threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  sighting_timestamp: Schema.optionalKey(TimestampSchema),
  disable_correlation: Schema.optionalKey(DisableCorrelationFlagSchema),
  extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
  event_creator_email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
})

export type EventNoIdSchema = Schema.Schema.Type<typeof EventNoIdSchema>

export const EventSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(EventIdSchema) })
  const M1 = EventNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventSchema = Schema.Schema.Type<typeof EventSchema>

export const ObjectNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 131071, {
    expected: 'a string of at most 131071 characters',
  }),
).annotate({ jsonSchemaExamples: ['ail-leak'] })

export type ObjectNameSchema = Schema.Schema.Type<typeof ObjectNameSchema>

export const ObjectMetaCategorySchema = Schema.String

export type ObjectMetaCategorySchema = Schema.Schema.Type<typeof ObjectMetaCategorySchema>

export const ObjectDescriptionSchema = Schema.String

export type ObjectDescriptionSchema = Schema.Schema.Type<typeof ObjectDescriptionSchema>

export const ObjectTemplateVersionSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['1'],
})

export type ObjectTemplateVersionSchema = Schema.Schema.Type<typeof ObjectTemplateVersionSchema>

export const ObjectSchema = Schema.Struct({
  id: Schema.optionalKey(ObjectIdSchema),
  name: Schema.optionalKey(ObjectNameSchema),
  'meta-category': Schema.optionalKey(ObjectMetaCategorySchema),
  description: Schema.optionalKey(ObjectDescriptionSchema),
  template_uuid: Schema.optionalKey(UUIDSchema),
  template_version: Schema.optionalKey(ObjectTemplateVersionSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  comment: Schema.optionalKey(Schema.String),
  deleted: Schema.optionalKey(Schema.Boolean),
  first_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  last_seen: Schema.optionalKey(
    Schema.Union([
      NullableMicroTimestampSchema,
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ]),
  ),
  Attribute: Schema.optionalKey(Schema.Array(AttributeSchema)),
})

export type ObjectSchema = Schema.Schema.Type<typeof ObjectSchema>

export const TagListSchema = Schema.Array(TagSchema)

export type TagListSchema = Schema.Schema.Type<typeof TagListSchema>

export const AttributeRestSearchListItemSchema = (() => {
  const M0 = ExtendedAttributeSchema
  const M1 = Schema.Struct({
    Event: Schema.optionalKey(EventSchema),
    Object: Schema.optionalKey(ObjectSchema),
    Tag: Schema.optionalKey(TagListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type AttributeRestSearchListItemSchema = Schema.Schema.Type<
  typeof AttributeRestSearchListItemSchema
>

export const AttributeRestSearchListSchema = Schema.Array(AttributeRestSearchListItemSchema)

export type AttributeRestSearchListSchema = Schema.Schema.Type<typeof AttributeRestSearchListSchema>

export const AttributeStatisticsResponseSchema = Schema.Struct({}).annotate({
  description:
    'Dictionary of attribute types/categories showing the amount of occurrences/percentage.',
  jsonSchemaExamples: [[{ 'Antivirus detection': '10' }, { 'Artifacts dropped': '20' }]],
})

export type AttributeStatisticsResponseSchema = Schema.Schema.Type<
  typeof AttributeStatisticsResponseSchema
>

export const DescribeAttributeTypesResponseSchema = Schema.Struct({
  sane_defaults: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          md5: { default_category: 'Payload delivery', to_ids: 1 },
          pdb: { default_category: 'Artifacts dropped', to_ids: 0 },
        },
      ],
    }),
  ),
  types: Schema.optionalKey(Schema.Array(AttributeTypeSchema)),
  categories: Schema.optionalKey(Schema.Array(AttributeCategorySchema)),
  category_type_mappings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        {
          'Internal reference': ['text', 'link', 'comment', 'other'],
          'Antivirus detection': ['link', 'comment', 'text', 'hex', 'other'],
        },
      ],
    }),
  ),
}).annotate({
  description: 'Lists available attribute types, default categories and category-type mappings.',
})

export type DescribeAttributeTypesResponseSchema = Schema.Schema.Type<
  typeof DescribeAttributeTypesResponseSchema
>

export const PageSearchFilterSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
)

export type PageSearchFilterSchema = Schema.Schema.Type<typeof PageSearchFilterSchema>

export const LimitSearchFilterSchema = Schema.NullOr(
  Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)),
).annotate({
  description:
    "Maximum number of results to be returned. Can't be greater than the one set for your role. 0 means maximum.",
})

export type LimitSearchFilterSchema = Schema.Schema.Type<typeof LimitSearchFilterSchema>

export const OrganisationNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ORGNAME'] })

export type OrganisationNameSchema = Schema.Schema.Type<typeof OrganisationNameSchema>

export const TagsRestSearchFilterSchema = Schema.NullOr(
  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['tlp:amber'] })),
)

export type TagsRestSearchFilterSchema = Schema.Schema.Type<typeof TagsRestSearchFilterSchema>

export const SearchAllRestSearchFilterSchema = Schema.String.annotate({
  description:
    'Search events by matching any tag names, event descriptions, attribute values or attribute comments',
  jsonSchemaExamples: ['malware'],
})

export type SearchAllRestSearchFilterSchema = Schema.Schema.Type<
  typeof SearchAllRestSearchFilterSchema
>

export const DateRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  description:
    'You can use any of the valid time related filters (examples: 7d, timestamps, [14d, 7d] for ranges, etc.)',
})

export type DateRestSearchFilterSchema = Schema.Schema.Type<typeof DateRestSearchFilterSchema>

export const LastRestSearchFilterSchema = Schema.NullOr(
  Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
).annotate({
  description:
    'Events published within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m), ISO 8601 datetime format or timestamp',
})

export type LastRestSearchFilterSchema = Schema.Schema.Type<typeof LastRestSearchFilterSchema>

export const WithAttachmentsRestSearchFilterSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Extends the response with the base64 representation of the attachment, if there is one',
})

export type WithAttachmentsRestSearchFilterSchema = Schema.Schema.Type<
  typeof WithAttachmentsRestSearchFilterSchema
>

export const EnforceWarninglistRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Should the warning list be enforced. Adds blocked field for matching attributes',
})

export type EnforceWarninglistRestSearchFilterSchema = Schema.Schema.Type<
  typeof EnforceWarninglistRestSearchFilterSchema
>

export const ToIDSRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type ToIDSRestSearchFlagSchema = Schema.Schema.Type<typeof ToIDSRestSearchFlagSchema>

export const SoftDeletedFlagValuesToIncludeSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Whether to include soft-deleted attributes. Default value 0. If set to 1, only deleted attributes will be returned. If set to [0,1], both deleted and non-deleted attributes will be returned.',
})

export type SoftDeletedFlagValuesToIncludeSchema = Schema.Schema.Type<
  typeof SoftDeletedFlagValuesToIncludeSchema
>

export const SharingGroupIDRestSearchFilterSchema = Schema.NullOr(Schema.Unknown).annotate({
  description: 'Sharing group ID(s), either as single string or list of IDs',
})

export type SharingGroupIDRestSearchFilterSchema = Schema.Schema.Type<
  typeof SharingGroupIDRestSearchFilterSchema
>

export const DecayingModelRestSearchFilterSchema = Schema.String.annotate({
  description: 'Specify the decaying model from which the decaying score should be calculated',
})

export type DecayingModelRestSearchFilterSchema = Schema.Schema.Type<
  typeof DecayingModelRestSearchFilterSchema
>

export const DecayingModelScoreRestSearchFilterSchema = Schema.String.annotate({
  description: 'An alias to override on-the-fly the threshold of the decaying model',
})

export type DecayingModelScoreRestSearchFilterSchema = Schema.Schema.Type<
  typeof DecayingModelScoreRestSearchFilterSchema
>

export const IncludeEventUUIDRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include matching eventUuids in the response' })

export type IncludeEventUUIDRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeEventUUIDRestSearchFlagSchema
>

export const IncludeEventTagsRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include tags of matching events in the response' })

export type IncludeEventTagsRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeEventTagsRestSearchFlagSchema
>

export const IncludeProposalsRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include proposals of matching events in the response' })

export type IncludeProposalsRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeProposalsRestSearchFlagSchema
>

export const RequestedAttributesRestSearchFilterSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['id'] }),
).annotate({ description: 'List of properties that will be selected in the CSV export' })

export type RequestedAttributesRestSearchFilterSchema = Schema.Schema.Type<
  typeof RequestedAttributesRestSearchFilterSchema
>

export const IncludeContextRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Adds events context fields in the CSV export',
})

export type IncludeContextRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeContextRestSearchFlagSchema
>

export const HeaderlessRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Removes header in the CSV export',
})

export type HeaderlessRestSearchFlagSchema = Schema.Schema.Type<
  typeof HeaderlessRestSearchFlagSchema
>

export const IncludeWarninglistHitsRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type IncludeWarninglistHitsRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeWarninglistHitsRestSearchFlagSchema
>

export const AttackGalaxyRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: ['mitre-attack'],
})

export type AttackGalaxyRestSearchFilterSchema = Schema.Schema.Type<
  typeof AttackGalaxyRestSearchFilterSchema
>

export const ObjectRelationRestSearchFilterSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Filter by the attribute object relation value',
  jsonSchemaExamples: ['filepath'],
})

export type ObjectRelationRestSearchFilterSchema = Schema.Schema.Type<
  typeof ObjectRelationRestSearchFilterSchema
>

export const IncludeSightingDbRestSearchFlagSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Extend response with Sightings DB results if the module is enabled',
})

export type IncludeSightingDbRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeSightingDbRestSearchFlagSchema
>

export const IncludeCorrelationsRestSearchFlagSchema = Schema.NullOr(Schema.Boolean)

export type IncludeCorrelationsRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeCorrelationsRestSearchFlagSchema
>

export const IncludeDecayScoreRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include all enabled decaying score' })

export type IncludeDecayScoreRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeDecayScoreRestSearchFlagSchema
>

export const IncludeFullModelRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include all model information of matching events in the response' })

export type IncludeFullModelRestSearchFlagSchema = Schema.Schema.Type<
  typeof IncludeFullModelRestSearchFlagSchema
>

export const ExcludeDecayedRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Should the decayed elements by excluded' })

export type ExcludeDecayedRestSearchFlagSchema = Schema.Schema.Type<
  typeof ExcludeDecayedRestSearchFlagSchema
>

export const AttributesRestSearchReturnFormatSchema = Schema.Literals([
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
]).annotate({ description: 'Format of the response payload' })

export type AttributesRestSearchReturnFormatSchema = Schema.Schema.Type<
  typeof AttributesRestSearchReturnFormatSchema
>

export const AttributeRestSearchFilterSchema = Schema.Struct({
  page: Schema.optionalKey(PageSearchFilterSchema),
  limit: Schema.optionalKey(LimitSearchFilterSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  value1: Schema.optionalKey(AttributeValueSchema),
  value2: Schema.optionalKey(AttributeValueSchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
  tags: Schema.optionalKey(TagsRestSearchFilterSchema),
  searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  from: Schema.optionalKey(DateRestSearchFilterSchema),
  to: Schema.optionalKey(DateRestSearchFilterSchema),
  last: Schema.optionalKey(LastRestSearchFilterSchema),
  eventid: Schema.optionalKey(EventIdSchema),
  withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  attribute_timestamp: Schema.optionalKey(TimestampSchema),
  enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
  to_ids: Schema.optionalKey(ToIDSRestSearchFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
  event_timestamp: Schema.optionalKey(TimestampSchema),
  threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
  eventinfo: Schema.optionalKey(Schema.String.annotate({ description: 'Quick event description' })),
  sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
  decayingModel: Schema.optionalKey(DecayingModelRestSearchFilterSchema),
  score: Schema.optionalKey(DecayingModelScoreRestSearchFilterSchema),
  first_seen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  last_seen: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Seen within the last x amount of time, where x can be defined in days, hours, minutes (for example 5d or 12h or 30m)',
    }),
  ),
  includeEventUuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: Schema.optionalKey(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: Schema.optionalKey(IncludeProposalsRestSearchFlagSchema),
  requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
  includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
  includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
  attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
  object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
  includeSightings: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: Schema.optionalKey(IncludeCorrelationsRestSearchFlagSchema),
  modelOverrides: Schema.optionalKey(DecayingModelParametersSchema),
  includeDecayScore: Schema.optionalKey(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: Schema.optionalKey(IncludeFullModelRestSearchFlagSchema),
  excludeDecayed: Schema.optionalKey(ExcludeDecayedRestSearchFlagSchema),
  returnFormat: Schema.optionalKey(AttributesRestSearchReturnFormatSchema),
})

export type AttributeRestSearchFilterSchema = Schema.Schema.Type<
  typeof AttributeRestSearchFilterSchema
>

export const EventOrganisationSchema = Schema.Struct({
  id: Schema.optionalKey(OrganisationIdSchema),
  name: Schema.optionalKey(OrganisationNameSchema),
  uuid: Schema.optionalKey(UUIDSchema),
})

export type EventOrganisationSchema = Schema.Schema.Type<typeof EventOrganisationSchema>

export const EventTagIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventTagIdSchema = Schema.Schema.Type<typeof EventTagIdSchema>

export const IsLocalSchema = Schema.Boolean

export type IsLocalSchema = Schema.Schema.Type<typeof IsLocalSchema>

export const EventTagSchema = Schema.Struct({
  id: Schema.optionalKey(EventTagIdSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  tag_id: Schema.optionalKey(TagIdSchema),
  local: Schema.optionalKey(IsLocalSchema),
  Tag: Schema.optionalKey(TagSchema),
})

export type EventTagSchema = Schema.Schema.Type<typeof EventTagSchema>

export const EventTagListSchema = Schema.Array(EventTagSchema)

export type EventTagListSchema = Schema.Schema.Type<typeof EventTagListSchema>

export const EventReportIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type EventReportIdSchema = Schema.Schema.Type<typeof EventReportIdSchema>

export const EventReportNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Report of the incident'] })

export type EventReportNameSchema = Schema.Schema.Type<typeof EventReportNameSchema>

export const EventReportValueSchema = Schema.String

export type EventReportValueSchema = Schema.Schema.Type<typeof EventReportValueSchema>

export const EventReportNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  name: Schema.optionalKey(EventReportNameSchema),
  content: Schema.optionalKey(EventReportValueSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  timestamp: Schema.optionalKey(NullableTimestampSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
})

export type EventReportNoIdSchema = Schema.Schema.Type<typeof EventReportNoIdSchema>

export const EventReportSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(EventReportIdSchema) })
  const M1 = EventReportNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventReportSchema = Schema.Schema.Type<typeof EventReportSchema>

export const FeedIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type FeedIdSchema = Schema.Schema.Type<typeof FeedIdSchema>

export const FeedNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['CIRCL OSINT Feed'] })

export type FeedNameSchema = Schema.Schema.Type<typeof FeedNameSchema>

export const FeedProviderSchema = Schema.String.annotate({ jsonSchemaExamples: ['CIRCL'] })

export type FeedProviderSchema = Schema.Schema.Type<typeof FeedProviderSchema>

export const FeedUrlSchema = Schema.String.annotate({
  jsonSchemaExamples: ['https://www.circl.lu/doc/misp/feed-osint'],
})

export type FeedUrlSchema = Schema.Schema.Type<typeof FeedUrlSchema>

export const FeedRulesSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Stringified JSON filter rules.',
  jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
})

export type FeedRulesSchema = Schema.Schema.Type<typeof FeedRulesSchema>

export const FeedEnabledFlagSchema = Schema.Boolean

export type FeedEnabledFlagSchema = Schema.Schema.Type<typeof FeedEnabledFlagSchema>

export const IsDefaultSchema = Schema.Boolean

export type IsDefaultSchema = Schema.Schema.Type<typeof IsDefaultSchema>

export const FeedSourceFormatSchema = Schema.Literals(['1', 'csv', 'freetext', 'misp'])

export type FeedSourceFormatSchema = Schema.Schema.Type<typeof FeedSourceFormatSchema>

export const FeedFixedEventSchema = Schema.Boolean.annotate({
  description: 'target_event option might be considered',
})

export type FeedFixedEventSchema = Schema.Schema.Type<typeof FeedFixedEventSchema>

export const FeedDeltaMergeFlagSchema = Schema.Boolean.annotate({
  description: 'Merge attributes (only add new attribute, remove revoked attributes)',
})

export type FeedDeltaMergeFlagSchema = Schema.Schema.Type<typeof FeedDeltaMergeFlagSchema>

export const FeedOverrideIDSFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedOverrideIDSFlagSchema = Schema.Schema.Type<typeof FeedOverrideIDSFlagSchema>

export const FeedSettingsSchema = Schema.NullOr(Schema.String).annotate({
  jsonSchemaExamples: [
    '{"csv":{"value":"","delimiter":""},"common":{"excluderegex":""},"disable_correlation":"1"}',
  ],
})

export type FeedSettingsSchema = Schema.Schema.Type<typeof FeedSettingsSchema>

export const FeedInputSourceSchema = Schema.Literals(['local', 'network']).annotate({
  description:
    'Specify whether the source (url field) is a directory (local) or a genuine url (network).',
})

export type FeedInputSourceSchema = Schema.Schema.Type<typeof FeedInputSourceSchema>

export const FeedDeleteLocalFileFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to Off for this feed',
})

export type FeedDeleteLocalFileFlagSchema = Schema.Schema.Type<typeof FeedDeleteLocalFileFlagSchema>

export const FeedLookupVisibleFlagSchema = Schema.Boolean.annotate({
  description: 'The lookup will not be visible in the feed correlation',
})

export type FeedLookupVisibleFlagSchema = Schema.Schema.Type<typeof FeedLookupVisibleFlagSchema>

export const FeedHeadersSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Headers to be passed with the requests. All separated by \n',
  jsonSchemaExamples: ['X-Custom-Header-A: Foo\nX-Custom-Header-B: Bar\n'],
})

export type FeedHeadersSchema = Schema.Schema.Type<typeof FeedHeadersSchema>

export const FeedCachingEnabledFlagSchema = Schema.Boolean.annotate({
  description: 'The feed is cached',
})

export type FeedCachingEnabledFlagSchema = Schema.Schema.Type<typeof FeedCachingEnabledFlagSchema>

export const FeedForceToIDSFlagSchema = Schema.Boolean.annotate({
  description: 'The IDS flags will be set to On for this feed',
})

export type FeedForceToIDSFlagSchema = Schema.Schema.Type<typeof FeedForceToIDSFlagSchema>

export const FeedCacheTimestampSchema = Schema.NullOr(
  Schema.Union([TimestampSchema, Schema.Boolean]),
)

export type FeedCacheTimestampSchema = Schema.Schema.Type<typeof FeedCacheTimestampSchema>

export const FeedNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(FeedNameSchema),
  provider: Schema.optionalKey(FeedProviderSchema),
  url: Schema.optionalKey(FeedUrlSchema),
  rules: Schema.optionalKey(FeedRulesSchema),
  enabled: Schema.optionalKey(FeedEnabledFlagSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  tag_id: Schema.optionalKey(TagIdSchema),
  default: Schema.optionalKey(IsDefaultSchema),
  source_format: Schema.optionalKey(FeedSourceFormatSchema),
  fixed_event: Schema.optionalKey(FeedFixedEventSchema),
  delta_merge: Schema.optionalKey(FeedDeltaMergeFlagSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  publish: Schema.optionalKey(PublishedFlagSchema),
  override_ids: Schema.optionalKey(FeedOverrideIDSFlagSchema),
  settings: Schema.optionalKey(FeedSettingsSchema),
  input_source: Schema.optionalKey(FeedInputSourceSchema),
  delete_local_file: Schema.optionalKey(FeedDeleteLocalFileFlagSchema),
  lookup_visible: Schema.optionalKey(FeedLookupVisibleFlagSchema),
  headers: Schema.optionalKey(FeedHeadersSchema),
  caching_enabled: Schema.optionalKey(FeedCachingEnabledFlagSchema),
  force_to_ids: Schema.optionalKey(FeedForceToIDSFlagSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  cache_timestamp: Schema.optionalKey(FeedCacheTimestampSchema),
})

export type FeedNoIdSchema = Schema.Schema.Type<typeof FeedNoIdSchema>

export const FeedSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(FeedIdSchema) })
  const M1 = FeedNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type FeedSchema = Schema.Schema.Type<typeof FeedSchema>

type ExtendedEventType = Schema.Schema.Type<typeof EventSchema> & {
  Feed?: Schema.Schema.Type<typeof FeedSchema>
  Org?: Schema.Schema.Type<typeof EventOrganisationSchema>
  Orgc?: Schema.Schema.Type<typeof EventOrganisationSchema>
  Attribute?: Schema.Schema.Type<typeof AttributeListSchema>
  ShadowAttribute?: Schema.Schema.Type<typeof AttributeListSchema>
  RelatedEvent?: readonly { Event?: ExtendedEventType }[]
  Galaxy?: readonly Schema.Schema.Type<typeof GalaxySchema>[]
  Object?: readonly Schema.Schema.Type<typeof ObjectSchema>[]
  EventReport?: readonly Schema.Schema.Type<typeof EventReportSchema>[]
  Tag?: Schema.Schema.Type<typeof TagListSchema>
}

export const ExtendedEventSchema: Schema.Codec<ExtendedEventType, unknown> = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    Feed: Schema.optionalKey(FeedSchema),
    Org: Schema.optionalKey(EventOrganisationSchema),
    Orgc: Schema.optionalKey(EventOrganisationSchema),
    Attribute: Schema.optionalKey(AttributeListSchema),
    ShadowAttribute: Schema.optionalKey(AttributeListSchema),
    RelatedEvent: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ Event: Schema.optionalKey(Schema.suspend(() => ExtendedEventSchema)) }),
      ),
    ),
    Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
    Object: Schema.optionalKey(Schema.Array(ObjectSchema)),
    EventReport: Schema.optionalKey(Schema.Array(EventReportSchema)),
    Tag: Schema.optionalKey(TagListSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedEventSchema = Schema.Schema.Type<typeof ExtendedEventSchema>

export const EditedEventSchema = Schema.Struct({
  Event: Schema.optionalKey(
    (() => {
      const M0 = ExtendedEventSchema
      const M1 = Schema.Struct({
        event_creator_email: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ),
        Galaxy: Schema.optionalKey(Schema.Array(GalaxySchema)),
        Object: Schema.optionalKey(Schema.Array(ObjectSchema)),
        EventReport: Schema.optionalKey(Schema.Array(EventReportSchema)),
        Tag: Schema.optionalKey(Schema.Array(TagSchema)),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type EditedEventSchema = Schema.Schema.Type<typeof EditedEventSchema>

export const SlimEventSchema = Schema.Struct({
  id: EventIdSchema,
  timestamp: TimestampSchema,
  sighting_timestamp: TimestampSchema,
  published: PublishedFlagSchema,
  uuid: UUIDSchema,
  orgc_uuid: Schema.optionalKey(UUIDSchema),
})

export type SlimEventSchema = Schema.Schema.Type<typeof SlimEventSchema>

export const EventListSchema = Schema.Array(EventSchema)

export type EventListSchema = Schema.Schema.Type<typeof EventListSchema>

export const ExtendedEventListSchema = Schema.Array(ExtendedEventSchema)

export type ExtendedEventListSchema = Schema.Schema.Type<typeof ExtendedEventListSchema>

export const SlimEventListSchema = Schema.Array(SlimEventSchema)

export type SlimEventListSchema = Schema.Schema.Type<typeof SlimEventListSchema>

export const EventRestSearchListSchema = Schema.Array(
  Schema.Struct({
    Event: Schema.optionalKey(
      (() => {
        const M0 = ExtendedEventSchema
        const M1 = SlimEventSchema
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ),
  }),
)

export type EventRestSearchListSchema = Schema.Schema.Type<typeof EventRestSearchListSchema>

export const ObjectRelationSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['sensor'] })

export type ObjectRelationSchema = Schema.Schema.Type<typeof ObjectRelationSchema>

export const ExtendedObjectSchema = (() => {
  const M0 = ObjectSchema
  const M1 = Schema.Struct({
    Event: Schema.optionalKey(
      Schema.Struct({
        id: Schema.optionalKey(EventIdSchema),
        info: Schema.optionalKey(EventInfoSchema),
        org_id: Schema.optionalKey(OrganisationIdSchema),
        orgc_id: Schema.optionalKey(OrganisationIdSchema),
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedObjectSchema = Schema.Schema.Type<typeof ExtendedObjectSchema>

export const ObjectTemplateIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ObjectTemplateIdSchema = Schema.Schema.Type<typeof ObjectTemplateIdSchema>

export const ObjectRestSearchListSchema = Schema.Struct({
  Object: Schema.optionalKey(ObjectSchema),
})

export type ObjectRestSearchListSchema = Schema.Schema.Type<typeof ObjectRestSearchListSchema>

export const IncludeAllTagsRestSearchFilterSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({ description: 'Include also exportable tags' })

export type IncludeAllTagsRestSearchFilterSchema = Schema.Schema.Type<
  typeof IncludeAllTagsRestSearchFilterSchema
>

export const AllowProposalBlockingRestSearchFlagSchema = Schema.Boolean.pipe(
  Schema.withDecodingDefault(Effect.succeed(false)),
).annotate({
  description:
    'Allow blocking attributes from to_ids sensitive exports if a proposal has been made to it to remove the IDS flag',
})

export type AllowProposalBlockingRestSearchFlagSchema = Schema.Schema.Type<
  typeof AllowProposalBlockingRestSearchFlagSchema
>

export const MetadataRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Will only return the metadata of the given query scope, contained data is omitted.',
})

export type MetadataRestSearchFilterSchema = Schema.Schema.Type<
  typeof MetadataRestSearchFilterSchema
>

export const ObjectsRestSearchReturnFormatSchema = Schema.Literal('json').annotate({
  description: 'Format of the response payload',
})

export type ObjectsRestSearchReturnFormatSchema = Schema.Schema.Type<
  typeof ObjectsRestSearchReturnFormatSchema
>

export const ObjectRestSearchFilterSchema = Schema.Struct({
  page: Schema.optionalKey(PageSearchFilterSchema),
  limit: Schema.optionalKey(LimitSearchFilterSchema),
  quickFilter: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
  object_name: Schema.optionalKey(ObjectNameSchema),
  object_template_uuid: Schema.optionalKey(UUIDSchema),
  object_template_version: Schema.optionalKey(ObjectTemplateVersionSchema),
  eventid: Schema.optionalKey(EventIdSchema),
  eventinfo: Schema.optionalKey(EventInfoSchema),
  ignore: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'If true matches both true and false values for `to_ids` and `published`',
  }),
  from: Schema.optionalKey(DateRestSearchFilterSchema),
  to: Schema.optionalKey(DateRestSearchFilterSchema),
  date: Schema.optionalKey(DateRestSearchFilterSchema),
  tags: Schema.optionalKey(TagsRestSearchFilterSchema),
  last: Schema.optionalKey(LastRestSearchFilterSchema),
  event_timestamp: Schema.optionalKey(TimestampSchema),
  publish_timestamp: Schema.optionalKey(TimestampSchema),
  org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
  uuid: Schema.optionalKey(UUIDSchema),
  value: Schema.optionalKey(AttributeValueSchema),
  type: Schema.optionalKey(AttributeTypeSchema),
  category: Schema.optionalKey(AttributeCategorySchema),
  object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
  attribute_timestamp: Schema.optionalKey(TimestampSchema),
  first_seen: Schema.optionalKey(NullableMicroTimestampSchema),
  last_seen: Schema.optionalKey(NullableMicroTimestampSchema),
  comment: Schema.optionalKey(AttributeCommentSchema),
  to_ids: Schema.optionalKey(ToIDSRestSearchFlagSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
  enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
  includeAllTags: Schema.optionalKey(IncludeAllTagsRestSearchFilterSchema),
  includeEventUuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  include_event_uuid: Schema.optionalKey(IncludeEventUUIDRestSearchFlagSchema),
  includeEventTags: Schema.optionalKey(IncludeEventTagsRestSearchFlagSchema),
  includeProposals: Schema.optionalKey(IncludeProposalsRestSearchFlagSchema),
  includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
  includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  includeSightings: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
  includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
  includeCorrelations: Schema.optionalKey(IncludeCorrelationsRestSearchFlagSchema),
  includeDecayScore: Schema.optionalKey(IncludeDecayScoreRestSearchFlagSchema),
  includeFullModel: Schema.optionalKey(IncludeFullModelRestSearchFlagSchema),
  allow_proposal_blocking: Schema.optionalKey(AllowProposalBlockingRestSearchFlagSchema),
  metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
  attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
  excludeDecayed: Schema.optionalKey(ExcludeDecayedRestSearchFlagSchema),
  decayingModel: Schema.optionalKey(DecayingModelRestSearchFilterSchema),
  modelOverrides: Schema.optionalKey(DecayingModelParametersSchema),
  score: Schema.optionalKey(DecayingModelScoreRestSearchFilterSchema),
  returnFormat: Schema.optionalKey(ObjectsRestSearchReturnFormatSchema),
})

export type ObjectRestSearchFilterSchema = Schema.Schema.Type<typeof ObjectRestSearchFilterSchema>

export const SightingIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type SightingIdSchema = Schema.Schema.Type<typeof SightingIdSchema>

export const SightingSchema = Schema.Struct({
  id: Schema.optionalKey(SightingIdSchema),
  attribute_id: Schema.optionalKey(AttributeIdSchema),
  event_id: Schema.optionalKey(EventIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  date_sighting: Schema.optionalKey(TimestampSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  source: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  attribute_uuid: Schema.optionalKey(UUIDSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      uuid: Schema.optionalKey(UUIDSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
    }),
  ),
})

export type SightingSchema = Schema.Schema.Type<typeof SightingSchema>

export const GalaxyClusterIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyClusterIdSchema = Schema.Schema.Type<typeof GalaxyClusterIdSchema>

export const GalaxyClusterValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Brute Force - T1110'] })

export type GalaxyClusterValueSchema = Schema.Schema.Type<typeof GalaxyClusterValueSchema>

export const GalaxyClusterTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['mitre-enterprise-attack-attack-pattern'] })

export type GalaxyClusterTypeSchema = Schema.Schema.Type<typeof GalaxyClusterTypeSchema>

export const GalaxyClusterDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({
  jsonSchemaExamples: [
    'Adversaries may use brute force techniques to attempt access to accounts when passwords are unknown or when password hashes are obtained...',
  ],
})

export type GalaxyClusterDescriptionSchema = Schema.Schema.Type<
  typeof GalaxyClusterDescriptionSchema
>

export const GalaxyClusterSourceSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['https://github.com/mitre/cti'] })

export type GalaxyClusterSourceSchema = Schema.Schema.Type<typeof GalaxyClusterSourceSchema>

export const GalaxyClusterAuthorsSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['MITRE'] }),
)

export type GalaxyClusterAuthorsSchema = Schema.Schema.Type<typeof GalaxyClusterAuthorsSchema>

export const GalaxyClusterVersionSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type GalaxyClusterVersionSchema = Schema.Schema.Type<typeof GalaxyClusterVersionSchema>

export const GalaxyElementIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type GalaxyElementIdSchema = Schema.Schema.Type<typeof GalaxyElementIdSchema>

export const GalaxyElementKeySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['categories'] })

export type GalaxyElementKeySchema = Schema.Schema.Type<typeof GalaxyElementKeySchema>

export const GalaxyElementValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Military'] })

export type GalaxyElementValueSchema = Schema.Schema.Type<typeof GalaxyElementValueSchema>

export const GalaxyElementSchema = Schema.Struct({
  id: Schema.optionalKey(GalaxyElementIdSchema),
  galaxy_cluster_id: Schema.optionalKey(GalaxyClusterIdSchema),
  key: Schema.optionalKey(GalaxyElementKeySchema),
  value: Schema.optionalKey(GalaxyElementValueSchema),
})

export type GalaxyElementSchema = Schema.Schema.Type<typeof GalaxyElementSchema>

export const GalaxyElementListSchema = Schema.Array(GalaxyElementSchema)

export type GalaxyElementListSchema = Schema.Schema.Type<typeof GalaxyElementListSchema>

export const GalaxyClusterRelationListSchema = Schema.Array(GalaxyElementSchema)

export type GalaxyClusterRelationListSchema = Schema.Schema.Type<
  typeof GalaxyClusterRelationListSchema
>

export const GalaxyClusterNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  collection_uuid: Schema.optionalKey(UUIDSchema),
  type: Schema.optionalKey(GalaxyClusterTypeSchema),
  value: Schema.optionalKey(GalaxyClusterValueSchema),
  tag_name: Schema.optionalKey(TagNameSchema),
  description: Schema.optionalKey(GalaxyClusterDescriptionSchema),
  galaxy_id: Schema.optionalKey(GalaxyIdSchema),
  source: Schema.optionalKey(GalaxyClusterSourceSchema),
  authors: Schema.optionalKey(GalaxyClusterAuthorsSchema),
  version: Schema.optionalKey(GalaxyClusterVersionSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  orgc_id: Schema.optionalKey(OrganisationIdSchema),
  default: Schema.optionalKey(IsDefaultSchema),
  locked: Schema.optionalKey(IsLockedSchema),
  extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
  extends_version: Schema.optionalKey(GalaxyClusterVersionSchema),
  published: Schema.optionalKey(PublishedFlagSchema),
  deleted: Schema.optionalKey(SoftDeletedFlagSchema),
  GalaxyElement: Schema.optionalKey(Schema.Array(GalaxyElementSchema)),
})

export type GalaxyClusterNoIdSchema = Schema.Schema.Type<typeof GalaxyClusterNoIdSchema>

export const GalaxyClusterNoIdWithGalaxySchema = (() => {
  const M0 = GalaxyClusterNoIdSchema
  const M1 = Schema.Struct({
    Galaxy: Schema.optionalKey(Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type GalaxyClusterNoIdWithGalaxySchema = Schema.Schema.Type<
  typeof GalaxyClusterNoIdWithGalaxySchema
>

export const GalaxyClusterSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(GalaxyClusterIdSchema) })
  const M1 = GalaxyClusterNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'MISP galaxy is a simple method to express a large object called cluster that can be attached to MISP events or attributes.',
})

export type GalaxyClusterSchema = Schema.Schema.Type<typeof GalaxyClusterSchema>

export const OrganisationTypeSchema = Schema.NullOr(
  Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['ADMIN'] })

export type OrganisationTypeSchema = Schema.Schema.Type<typeof OrganisationTypeSchema>

export const OrganisationNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(OrganisationNameSchema),
  date_created: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-06-14 14:29:19'] }),
  ),
  date_modified: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2021-06-14 14:29:19'] }),
  ),
  description: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(OrganisationTypeSchema),
  nationality: Schema.optionalKey(Schema.String),
  sector: Schema.optionalKey(Schema.String),
  created_by: Schema.optionalKey(UserIdSchema),
  uuid: Schema.optionalKey(Schema.String),
  contacts: Schema.optionalKey(Schema.NullOr(Schema.String)),
  local: Schema.optionalKey(Schema.Boolean),
  restricted_to_domain: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isPattern(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ),
    ),
  ),
  landingpage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_count: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$/))).annotate({
      jsonSchemaExamples: ['3'],
    }),
  ),
  created_by_email: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type OrganisationNoIdSchema = Schema.Schema.Type<typeof OrganisationNoIdSchema>

export const OrganisationSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(OrganisationIdSchema) })
  const M1 = OrganisationNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type OrganisationSchema = Schema.Schema.Type<typeof OrganisationSchema>

export const ExtendedGalaxyClusterSchema = (() => {
  const M0 = GalaxyClusterSchema
  const M1 = Schema.Struct({
    Galaxy: Schema.optionalKey(GalaxySchema),
    GalaxyClusterRelation: Schema.optionalKey(GalaxyClusterRelationListSchema),
    Org: Schema.optionalKey(OrganisationSchema),
    Orgc: Schema.optionalKey(OrganisationSchema),
    tag_count: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    tag_id: Schema.optionalKey(TagIdSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: "A galaxy cluster with all it's details." })

export type ExtendedGalaxyClusterSchema = Schema.Schema.Type<typeof ExtendedGalaxyClusterSchema>

export const ExtendedGalaxySchema = Schema.Struct({
  Galaxy: Schema.optionalKey(GalaxySchema),
  GalaxyCluster: Schema.optionalKey(Schema.Array(GalaxyClusterSchema)),
}).annotate({ description: "A galaxy with it's galaxy cluster details." })

export type ExtendedGalaxySchema = Schema.Schema.Type<typeof ExtendedGalaxySchema>

export const GalaxyMispFormatSchema = Schema.Struct({
  name: Schema.optionalKey(GalaxyNameSchema),
  type: Schema.optionalKey(GalaxyTypeSchema),
  authors: Schema.optionalKey(GalaxyClusterAuthorsSchema),
  version: Schema.optionalKey(Schema.Union([Schema.Boolean, GalaxyClusterVersionSchema])),
  uuid: Schema.optionalKey(UUIDSchema),
  source: Schema.optionalKey(GalaxyClusterSourceSchema),
  values: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        description: Schema.optionalKey(GalaxyClusterDescriptionSchema),
        uuid: Schema.optionalKey(UUIDSchema),
        value: Schema.optionalKey(GalaxyClusterValueSchema),
        extends_uuid: Schema.optionalKey(ExtendsUUIDSchema),
        extends_Version: Schema.optionalKey(GalaxyClusterVersionSchema),
        meta: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Each Galaxy element associated to this cluster represents a key-value property.',
            jsonSchemaExamples: [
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
}).annotate({ description: 'Galaxy and clusters representation in misp-galaxy format.' })

export type GalaxyMispFormatSchema = Schema.Schema.Type<typeof GalaxyMispFormatSchema>

export const GalaxyValueSearchFilterSchema = Schema.String.annotate({
  description:
    'Text search term to find a matching galaxy name, namespace, description, kill_chain_order or uuid.',
  jsonSchemaExamples: ['botnet'],
})

export type GalaxyValueSearchFilterSchema = Schema.Schema.Type<typeof GalaxyValueSearchFilterSchema>

export const ImportGalaxyClusterItemSchema = Schema.Struct({
  GalaxyCluster: Schema.optionalKey(GalaxyClusterNoIdWithGalaxySchema),
})

export type ImportGalaxyClusterItemSchema = Schema.Schema.Type<typeof ImportGalaxyClusterItemSchema>

export const TagCollectionIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TagCollectionIdSchema = Schema.Schema.Type<typeof TagCollectionIdSchema>

export const TaxonomyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TaxonomyIdSchema = Schema.Schema.Type<typeof TaxonomyIdSchema>

export const TaxonomyNamespaceSchema = Schema.String.annotate({ jsonSchemaExamples: ['tlp'] })

export type TaxonomyNamespaceSchema = Schema.Schema.Type<typeof TaxonomyNamespaceSchema>

export const TaxonomyDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyDescriptionSchema = Schema.Schema.Type<typeof TaxonomyDescriptionSchema>

export const TaxonomyVersionSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['5'],
})

export type TaxonomyVersionSchema = Schema.Schema.Type<typeof TaxonomyVersionSchema>

export const TaxonomySchema = Schema.Struct({
  id: Schema.optionalKey(TaxonomyIdSchema),
  namespace: Schema.optionalKey(TaxonomyNamespaceSchema),
  description: Schema.optionalKey(TaxonomyDescriptionSchema),
  version: Schema.optionalKey(TaxonomyVersionSchema),
  enabled: Schema.optionalKey(Schema.Boolean),
  exclusive: Schema.optionalKey(Schema.Boolean),
  required: Schema.optionalKey(Schema.Boolean),
})

export type TaxonomySchema = Schema.Schema.Type<typeof TaxonomySchema>

export const TaxonomyPredicateIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type TaxonomyPredicateIdSchema = Schema.Schema.Type<typeof TaxonomyPredicateIdSchema>

export const TaxonomyPredicateValueSchema = Schema.String.annotate({
  jsonSchemaExamples: ['white'],
})

export type TaxonomyPredicateValueSchema = Schema.Schema.Type<typeof TaxonomyPredicateValueSchema>

export const TaxonomyPredicateExpandedSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    '(TLP:WHITE) Information can be shared publicly in accordance with the law.',
  ],
})

export type TaxonomyPredicateExpandedSchema = Schema.Schema.Type<
  typeof TaxonomyPredicateExpandedSchema
>

export const TaxonomyPredicateDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: [
    'Disclosure is not limited.  Sources may use TLP:WHITE when information carries minimal or no foreseeable risk of misuse, in accordance with applicable rules and procedures for public release. Subject to standard copyright rules, TLP:WHITE information may be distributed without restriction.',
  ],
})

export type TaxonomyPredicateDescriptionSchema = Schema.Schema.Type<
  typeof TaxonomyPredicateDescriptionSchema
>

export const TaxonomyPredicateSchema = Schema.Struct({
  id: Schema.optionalKey(TaxonomyPredicateIdSchema),
  taxonomy_id: Schema.optionalKey(TaxonomyIdSchema),
  value: Schema.optionalKey(TaxonomyPredicateValueSchema),
  expanded: Schema.optionalKey(TaxonomyPredicateExpandedSchema),
  colour: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['#ffffff'] })),
  description: Schema.optionalKey(TaxonomyPredicateDescriptionSchema),
  exclusive: Schema.optionalKey(Schema.Boolean),
  numerical_value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})

export type TaxonomyPredicateSchema = Schema.Schema.Type<typeof TaxonomyPredicateSchema>

export const ExtendedTagSchema = Schema.Struct({
  Tag: Schema.optionalKey(TagSchema),
  Taxonomy: Schema.optionalKey(TaxonomySchema),
  TaxonomyPredicate: Schema.optionalKey(TaxonomyPredicateSchema),
  GalaxyCluster: Schema.optionalKey(GalaxyClusterSchema),
})

export type ExtendedTagSchema = Schema.Schema.Type<typeof ExtendedTagSchema>

export const TaxonomyPredicateExportSchema = Schema.Struct({
  value: Schema.optionalKey(TaxonomyPredicateValueSchema),
  expanded: Schema.optionalKey(TaxonomyPredicateExpandedSchema),
})

export type TaxonomyPredicateExportSchema = Schema.Schema.Type<typeof TaxonomyPredicateExportSchema>

export const TaxonomyEntryExportSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['spam'] })),
  expanded: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['spam'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'Spam or ‘unsolicited bulk e-mail’, meaning that the recipient has not granted verifiable permission for the message to be sent and that the message is sent as part of a larger collection of messages, all having identical content.',
      ],
    }),
  ),
})

export type TaxonomyEntryExportSchema = Schema.Schema.Type<typeof TaxonomyEntryExportSchema>

export const TaxonomyValueExportSchema = Schema.Struct({
  predicate: Schema.optionalKey(TaxonomyPredicateValueSchema),
  entry: Schema.optionalKey(Schema.Array(TaxonomyEntryExportSchema)),
})

export type TaxonomyValueExportSchema = Schema.Schema.Type<typeof TaxonomyValueExportSchema>

export const TaxonomyEntrySchema = Schema.Struct({
  tag: Schema.optionalKey(TagNameSchema),
  expanded: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  exclusive_predicate: Schema.optionalKey(Schema.Boolean),
  existing_tag: Schema.optionalKey(Schema.Boolean),
})

export type TaxonomyEntrySchema = Schema.Schema.Type<typeof TaxonomyEntrySchema>

export const ServerIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ServerIdSchema = Schema.Schema.Type<typeof ServerIdSchema>

export const RoleIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type RoleIdSchema = Schema.Schema.Type<typeof RoleIdSchema>

export const UserNoIdSchema = Schema.Struct({
  org_id: Schema.optionalKey(OrganisationIdSchema),
  server_id: Schema.optionalKey(ServerIdSchema),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  autoalert: Schema.optionalKey(Schema.Boolean),
  authkey: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length === 40, {
          expected: 'a string of 40 characters',
        }),
      ),
    ).annotate({
      description:
        'API auth key used for the API, only set if MISP setting `Security.advanced_authkeys` is set to `false`.',
      jsonSchemaExamples: ['894c8d095180c7ea28789092e96ca6424199aa4f'],
    }),
  ),
  invited_by: Schema.optionalKey(UserIdSchema),
  gpgkey: Schema.optionalKey(Schema.NullOr(Schema.String)),
  certif_public: Schema.optionalKey(Schema.NullOr(Schema.String)),
  nids_sid: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^\d+$/),
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['4000000'] }),
  ),
  termsaccepted: Schema.optionalKey(Schema.Boolean),
  newsread: Schema.optionalKey(TimestampSchema),
  role_id: Schema.optionalKey(RoleIdSchema),
  change_pw: Schema.optionalKey(
    Schema.Literals(['0', '1']).annotate({ description: 'Password change required.' }),
  ),
  contactalert: Schema.optionalKey(Schema.Boolean),
  disabled: Schema.optionalKey(Schema.Boolean),
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  current_login: Schema.optionalKey(TimestampSchema),
  last_login: Schema.optionalKey(TimestampSchema),
  force_logout: Schema.optionalKey(Schema.Boolean),
  date_created: Schema.optionalKey(TimestampSchema),
  date_modified: Schema.optionalKey(TimestampSchema),
})

export type UserNoIdSchema = Schema.Schema.Type<typeof UserNoIdSchema>

export const ExtendedTaxonomyEntrySchema = (() => {
  const M0 = UserNoIdSchema
  const M1 = Schema.Struct({
    events: Schema.optionalKey(Schema.Number),
    attributes: Schema.optionalKey(Schema.Number),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedTaxonomyEntrySchema = Schema.Schema.Type<typeof ExtendedTaxonomyEntrySchema>

export const DashboardUserSettingSchema = Schema.Struct({
  widget: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MispStatusWidget'] })),
  position: Schema.optionalKey(
    Schema.Struct({
      x: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['0'] }),
      ),
      y: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['0'] }),
      ),
      width: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['2'] }),
      ),
      height: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['2'] }),
      ),
    }),
  ),
})

export type DashboardUserSettingSchema = Schema.Schema.Type<typeof DashboardUserSettingSchema>

export const PublishAlertFilterUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [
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

export type PublishAlertFilterUserSettingSchema = Schema.Schema.Type<
  typeof PublishAlertFilterUserSettingSchema
>

export const DashboardAccessUserSettingSchema = Schema.Boolean

export type DashboardAccessUserSettingSchema = Schema.Schema.Type<
  typeof DashboardAccessUserSettingSchema
>

export const HomepageUserSettingSchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['/events/index'] })),
})

export type HomepageUserSettingSchema = Schema.Schema.Type<typeof HomepageUserSettingSchema>

export const DefaultRestSearchParametersUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [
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

export type DefaultRestSearchParametersUserSettingSchema = Schema.Schema.Type<
  typeof DefaultRestSearchParametersUserSettingSchema
>

export const TagNumericalValueOverrideUserSettingSchema = Schema.Struct({}).annotate({
  jsonSchemaExamples: [[{ "false-positive:risk='medium'": 99 }]],
})

export type TagNumericalValueOverrideUserSettingSchema = Schema.Schema.Type<
  typeof TagNumericalValueOverrideUserSettingSchema
>

export const EventIndexHideColumnsUserSettingSchema = Schema.Array(
  Schema.String.annotate({ jsonSchemaExamples: ['clusters'] }),
)

export type EventIndexHideColumnsUserSettingSchema = Schema.Schema.Type<
  typeof EventIndexHideColumnsUserSettingSchema
>

export const UserSettingIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type UserSettingIdSchema = Schema.Schema.Type<typeof UserSettingIdSchema>

export const UserSettingNameSchema = Schema.Literals([
  'publish_alert_filter',
  'dashboard_access',
  'dashboard',
  'homepage',
  'default_restsearch_parameters',
  'tag_numerical_value_override',
  'event_index_hide_columns',
])

export type UserSettingNameSchema = Schema.Schema.Type<typeof UserSettingNameSchema>

export const UserSettingSchema = Schema.Struct({
  id: Schema.optionalKey(UserSettingIdSchema),
  setting: Schema.optionalKey(UserSettingNameSchema),
  value: Schema.optionalKey(
    Schema.Union([
      DashboardUserSettingSchema,
      PublishAlertFilterUserSettingSchema,
      DashboardAccessUserSettingSchema,
      HomepageUserSettingSchema,
      DefaultRestSearchParametersUserSettingSchema,
      TagNumericalValueOverrideUserSettingSchema,
      EventIndexHideColumnsUserSettingSchema,
    ]),
  ),
  user_id: Schema.optionalKey(UserIdSchema),
  timestamp: Schema.optionalKey(TimestampSchema),
})

export type UserSettingSchema = Schema.Schema.Type<typeof UserSettingSchema>

export const ViewUserSettingsSchema = Schema.Struct({
  publish_alert_filter: Schema.optionalKey(PublishAlertFilterUserSettingSchema),
  dashboard_access: Schema.optionalKey(DashboardAccessUserSettingSchema),
  dashboard: Schema.optionalKey(Schema.Array(DashboardUserSettingSchema)),
  homepage: Schema.optionalKey(HomepageUserSettingSchema),
  default_restsearch_parameters: Schema.optionalKey(DefaultRestSearchParametersUserSettingSchema),
  tag_numerical_value_override: Schema.optionalKey(TagNumericalValueOverrideUserSettingSchema),
  event_index_hide_columns: Schema.optionalKey(EventIndexHideColumnsUserSettingSchema),
})

export type ViewUserSettingsSchema = Schema.Schema.Type<typeof ViewUserSettingsSchema>

export const UserSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(UserIdSchema) })
  const M1 = UserNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserSchema = Schema.Schema.Type<typeof UserSchema>

export const RoleNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['ORGNAME'] })

export type RoleNameSchema = Schema.Schema.Type<typeof RoleNameSchema>

export const RoleSchema = Schema.Struct({
  id: Schema.optionalKey(RoleIdSchema),
  name: Schema.optionalKey(RoleNameSchema),
  perm_add: Schema.optionalKey(Schema.Boolean),
  perm_modify: Schema.optionalKey(Schema.Boolean),
  perm_modify_org: Schema.optionalKey(Schema.Boolean),
  perm_publish: Schema.optionalKey(Schema.Boolean),
  perm_delegate: Schema.optionalKey(Schema.Boolean),
  perm_sync: Schema.optionalKey(Schema.Boolean),
  perm_admin: Schema.optionalKey(Schema.Boolean),
  perm_audit: Schema.optionalKey(Schema.Boolean),
  perm_auth: Schema.optionalKey(Schema.Boolean),
  perm_site_admin: Schema.optionalKey(Schema.Boolean),
  perm_regexp_access: Schema.optionalKey(Schema.Boolean),
  perm_tagger: Schema.optionalKey(Schema.Boolean),
  perm_template: Schema.optionalKey(Schema.Boolean),
  perm_sharing_group: Schema.optionalKey(Schema.Boolean),
  perm_tag_editor: Schema.optionalKey(Schema.Boolean),
  perm_sighting: Schema.optionalKey(Schema.Boolean),
  perm_object_template: Schema.optionalKey(Schema.Boolean),
  perm_publish_zmq: Schema.optionalKey(Schema.Boolean),
  perm_publish_kafka: Schema.optionalKey(Schema.Boolean),
  perm_decaying: Schema.optionalKey(Schema.Boolean),
  perm_galaxy_editor: Schema.optionalKey(Schema.Boolean),
  default_role: Schema.optionalKey(Schema.Boolean),
  memory_limit: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$|^$/))),
  ),
  max_execution_time: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+$|^$/))),
  ),
  restricted_to_site_admin: Schema.optionalKey(Schema.Boolean),
  enforce_rate_limit: Schema.optionalKey(Schema.Boolean),
  rate_limit_count: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+$/))),
  permission: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['3'] }),
  ),
  permission_description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['publish'] }),
  ),
})

export type RoleSchema = Schema.Schema.Type<typeof RoleSchema>

export const ExtendedUserSchema = (() => {
  const M0 = UserSchema
  const M1 = Schema.Struct({
    User: Schema.optionalKey(UserSchema),
    Role: Schema.optionalKey(RoleSchema),
    UserSetting: Schema.optionalKey(ViewUserSettingsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ExtendedUserSchema = Schema.Schema.Type<typeof ExtendedUserSchema>

export const UserListItemSchema = Schema.Struct({
  User: Schema.optionalKey(UserSchema),
  Role: Schema.optionalKey(RoleSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
    }),
  ),
})

export type UserListItemSchema = Schema.Schema.Type<typeof UserListItemSchema>

export const UserListSchema = Schema.Array(UserListItemSchema)

export type UserListSchema = Schema.Schema.Type<typeof UserListSchema>

export const OrganisationListItemSchema = Schema.Struct({
  Organisation: Schema.optionalKey(OrganisationSchema),
})

export type OrganisationListItemSchema = Schema.Schema.Type<typeof OrganisationListItemSchema>

export const OrganisationListSchema = Schema.Array(OrganisationListItemSchema)

export type OrganisationListSchema = Schema.Schema.Type<typeof OrganisationListSchema>

export const ServerNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Phishing Server'] })

export type ServerNameSchema = Schema.Schema.Type<typeof ServerNameSchema>

export const AuthKeyRawSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length === 40, { expected: 'a string of 40 characters' }),
).annotate({ jsonSchemaExamples: ['894c8d095180c7ea28789092e96ca6424199aa4f'] })

export type AuthKeyRawSchema = Schema.Schema.Type<typeof AuthKeyRawSchema>

export const ServerNoIdSchema = Schema.Struct({
  name: Schema.optionalKey(ServerNameSchema),
  url: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['https://misppriv.circl.lu'] }),
  ),
  authkey: Schema.optionalKey(AuthKeyRawSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  push: Schema.optionalKey(Schema.Boolean),
  pull: Schema.optionalKey(Schema.Boolean),
  push_sightings: Schema.optionalKey(Schema.Boolean),
  push_galaxy_clusters: Schema.optionalKey(Schema.Boolean),
  pull_galaxy_clusters: Schema.optionalKey(Schema.Boolean),
  lastpulledid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  lastpushedid: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['12345'] }),
  ),
  organization: Schema.optionalKey(Schema.NullOr(Schema.String)),
  remote_org_id: Schema.optionalKey(OrganisationIdSchema),
  publish_without_email: Schema.optionalKey(Schema.Boolean),
  unpublish_event: Schema.optionalKey(Schema.Boolean),
  self_signed: Schema.optionalKey(Schema.Boolean),
  pull_rules: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stringified JSON rules for pulling events from this server.',
      jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]},"url_params":""}'],
    }),
  ),
  push_rules: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Stringified JSON rules for pushing events from this server.',
      jsonSchemaExamples: ['{"tags":{"OR":[],"NOT":[]},"orgs":{"OR":[],"NOT":[]}}'],
    }),
  ),
  cert_file: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Base64 encoded certificate' }),
  ),
  client_cert_file: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Base64 encoded client certificate' }),
  ),
  internal: Schema.optionalKey(Schema.Boolean),
  skip_proxy: Schema.optionalKey(Schema.Boolean),
  caching_enabled: Schema.optionalKey(Schema.Boolean),
  priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(/^\d+$/),
        Schema.makeFilter((input) => [...input].length <= 10, {
          expected: 'a string of at most 10 characters',
        }),
      ),
    ).annotate({ jsonSchemaExamples: ['1'] }),
  ),
  cache_timestamp: Schema.optionalKey(Schema.Boolean),
})

export type ServerNoIdSchema = Schema.Schema.Type<typeof ServerNoIdSchema>

export const ServerSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(ServerIdSchema) })
  const M1 = ServerNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type ServerSchema = Schema.Schema.Type<typeof ServerSchema>

export const ServerListItemSchema = Schema.Struct({
  Server: Schema.optionalKey(ServerSchema),
  Organisation: Schema.optionalKey(OrganisationSchema),
  RemoteOrg: Schema.optionalKey(OrganisationSchema),
  User: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type ServerListItemSchema = Schema.Schema.Type<typeof ServerListItemSchema>

export const ServerListSchema = Schema.Array(ServerListItemSchema)

export type ServerListSchema = Schema.Schema.Type<typeof ServerListSchema>

export const PhpServerSettingSchema = Schema.Struct({
  explanation: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'The maximum duration that a script can run (does not affect the background workers). A too low number will break long running scripts like comprehensive API exports',
      ],
    }),
  ),
  recommended: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [300] }),
      Schema.String,
    ]),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['seconds'] })),
  value: Schema.optionalKey(
    Schema.Union([
      Schema.Number.check(Schema.isInt32()).annotate({ jsonSchemaExamples: [300] }),
      Schema.String,
    ]),
  ),
})

export type PhpServerSettingSchema = Schema.Schema.Type<typeof PhpServerSettingSchema>

export const ServerPackageVersionSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1.2.0.11'] })),
  expected: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['>1.2.0.9'] })),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      jsonSchemaExamples: [1],
    }),
  ),
})

export type ServerPackageVersionSchema = Schema.Schema.Type<typeof ServerPackageVersionSchema>

export const DatabaseTableDiagnosticsSchema = Schema.Struct({
  used: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['207.63MB'] })),
  reclaimable: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['5MB'] })),
  table: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['attributes'] })),
})

export type DatabaseTableDiagnosticsSchema = Schema.Schema.Type<
  typeof DatabaseTableDiagnosticsSchema
>

export const MispSettingSchema = Schema.Struct({
  level: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
  value: Schema.optionalKey(Schema.Union([Schema.String, Schema.Boolean, Schema.Number])),
  errorMessage: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      jsonSchemaExamples: [
        'The currently set baseurl does not match the URL through which you have accessed the page. Disregard this if you are accessing the page via an alternate URL (for example via IP address).',
      ],
    }),
  ),
  test: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.String.annotate({ jsonSchemaExamples: ['testBaseURL'] }),
        Schema.Boolean,
      ]),
    ),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['string', 'boolean', 'numeric']).annotate({ jsonSchemaExamples: ['string'] }),
  ),
  null: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  subGroup: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['Enrichment'] }),
  ),
  cli_only: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [1] }),
  ),
  redacted: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  optionsSource: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  afterHook: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['cleanCacheFiles'] }),
  ),
  error: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [1] }),
  ),
  tab: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MISP'] })),
  setting: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MISP.baseurl'] })),
  options: Schema.optionalKey(
    Schema.NullOr(
      Schema.Union([
        Schema.Struct({}),
        Schema.String,
        Schema.Array(Schema.String),
        Schema.Array(Schema.Struct({})),
      ]),
    ),
  ),
})

export type MispSettingSchema = Schema.Schema.Type<typeof MispSettingSchema>

export const WorkerSchema = Schema.Struct({
  pid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1233] }),
  ),
  user: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['www-data'] })),
  alive: Schema.optionalKey(Schema.Boolean),
  correct_user: Schema.optionalKey(Schema.Boolean),
  ok: Schema.optionalKey(Schema.Boolean),
})

export type WorkerSchema = Schema.Schema.Type<typeof WorkerSchema>

export const WorkersStatusSchema = Schema.Struct({
  ok: Schema.optionalKey(Schema.Boolean),
  workers: Schema.optionalKey(Schema.Array(WorkerSchema)),
  jobCount: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ jsonSchemaExamples: [0] }),
  ),
})

export type WorkersStatusSchema = Schema.Schema.Type<typeof WorkersStatusSchema>

export const UpdateServerResultItemSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        'cd $(git rev-parse --show-toplevel) && git checkout app/composer.json 2>&1',
      ],
    }),
  ),
  output: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Updated 1 path from the index'] })),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
  ),
})

export type UpdateServerResultItemSchema = Schema.Schema.Type<typeof UpdateServerResultItemSchema>

export const WarninglistIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type WarninglistIdSchema = Schema.Schema.Type<typeof WarninglistIdSchema>

export const WarninglistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.128.0.0/24'] })),
  warninglist_id: Schema.optionalKey(WarninglistIdSchema),
})

export type WarninglistEntrySchema = Schema.Schema.Type<typeof WarninglistEntrySchema>

export const WarninglistSchema = Schema.Struct({
  id: Schema.optionalKey(WarninglistIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['List of known domains to know external IP'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['cidr', 'hostname', 'substring', 'string', 'regex']).annotate({
      jsonSchemaExamples: ['cidr'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['10'] }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  warninglist_entry_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  valid_attributes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of comma separated warninglist types.',
      jsonSchemaExamples: ['domain, hostname, domain|ip, uri, url'],
    }),
  ),
  WarninglistEntry: Schema.optionalKey(Schema.Array(WarninglistEntrySchema)),
})

export type WarninglistSchema = Schema.Schema.Type<typeof WarninglistSchema>

export const WarninglistsIdFilterSchema = Schema.Union([
  WarninglistIdSchema,
  Schema.Array(WarninglistIdSchema),
])

export type WarninglistsIdFilterSchema = Schema.Schema.Type<typeof WarninglistsIdFilterSchema>

export const WarninglistsNameFilterSchema = Schema.Union([
  Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] }),
  Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['%search term%'] })),
])

export type WarninglistsNameFilterSchema = Schema.Schema.Type<typeof WarninglistsNameFilterSchema>

export const NoticelistIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['3'] })

export type NoticelistIdSchema = Schema.Schema.Type<typeof NoticelistIdSchema>

export const NoticelistEntrySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  noticelist_id: Schema.optionalKey(NoticelistIdSchema),
  data: Schema.optionalKey(
    Schema.Struct({
      scope: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['attribute'] })),
      ),
      field: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['category'] })),
      ),
      value: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Person'] })),
      ),
      tags: Schema.optionalKey(Schema.Array(TagNameSchema)),
      message: Schema.optionalKey(
        Schema.Struct({
          en: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'This attribute is likely to contain personal data and the data subject is likely to be directly identifiable.',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
})

export type NoticelistEntrySchema = Schema.Schema.Type<typeof NoticelistEntrySchema>

export const NoticelistSchema = Schema.Struct({
  id: Schema.optionalKey(NoticelistIdSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['List of known domains to know external IP'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['cidr', 'hostname', 'substring', 'string', 'regex']).annotate({
      jsonSchemaExamples: ['cidr'],
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['10'] }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  warninglist_entry_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['1234'] }),
  ),
  valid_attributes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'List of comma separated warninglist types.',
      jsonSchemaExamples: ['domain, hostname, domain|ip, uri, url'],
    }),
  ),
  NoticelistEntry: Schema.optionalKey(Schema.Array(NoticelistEntrySchema)),
})

export type NoticelistSchema = Schema.Schema.Type<typeof NoticelistSchema>

export const SharingGroupServerIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupServerIdSchema = Schema.Schema.Type<typeof SharingGroupServerIdSchema>

export const SharingGroupOrganisationIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupOrganisationIdSchema = Schema.Schema.Type<
  typeof SharingGroupOrganisationIdSchema
>

export const SharingGroupNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 255, {
    expected: 'a string of at most 255 characters',
  }),
).annotate({ jsonSchemaExamples: ['Banking Sharing Group'] })

export type SharingGroupNameSchema = Schema.Schema.Type<typeof SharingGroupNameSchema>

export const SharingGroupDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
).annotate({ jsonSchemaExamples: ['Banking Institutions of X Sharing Group'] })

export type SharingGroupDescriptionSchema = Schema.Schema.Type<typeof SharingGroupDescriptionSchema>

export const SharingGroupReleasabilitySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 65535, {
    expected: 'a string of at most 65535 characters',
  }),
)

export type SharingGroupReleasabilitySchema = Schema.Schema.Type<
  typeof SharingGroupReleasabilitySchema
>

export const SharingGroupBlueprintIdSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(/^\d+$|^$/),
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ),
).annotate({ jsonSchemaExamples: ['1'] })

export type SharingGroupBlueprintIdSchema = Schema.Schema.Type<typeof SharingGroupBlueprintIdSchema>

export const SlimSharingGroupNoIdSchema = Schema.Struct({
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(SharingGroupNameSchema),
  description: Schema.optionalKey(SharingGroupDescriptionSchema),
  releasability: Schema.optionalKey(SharingGroupReleasabilitySchema),
  local: Schema.optionalKey(Schema.Boolean),
  active: Schema.optionalKey(Schema.Boolean),
  org_count: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({ jsonSchemaExamples: ['6'] }),
  ),
})

export type SlimSharingGroupNoIdSchema = Schema.Schema.Type<typeof SlimSharingGroupNoIdSchema>

export const SlimSharingGroupSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(SharingGroupIdSchema) })
  const M1 = SlimSharingGroupNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SlimSharingGroupSchema = Schema.Schema.Type<typeof SlimSharingGroupSchema>

export const SharingGroupNoIdSchema = (() => {
  const M0 = SlimSharingGroupNoIdSchema
  const M1 = Schema.Struct({
    organisation_uuid: Schema.optionalKey(UUIDSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    sync_user_id: Schema.optionalKey(UserIdSchema),
    created: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    modified: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    roaming: Schema.optionalKey(Schema.Boolean),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SharingGroupNoIdSchema = Schema.Schema.Type<typeof SharingGroupNoIdSchema>

export const SharingGroupSchema = (() => {
  const M0 = Schema.Struct({ id: Schema.optionalKey(SharingGroupIdSchema) })
  const M1 = SharingGroupNoIdSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type SharingGroupSchema = Schema.Schema.Type<typeof SharingGroupSchema>

export const SharingGroupOrganisationSchema = Schema.Struct({
  id: Schema.optionalKey(SharingGroupOrganisationIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  extend: Schema.optionalKey(Schema.Boolean),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
      uuid: Schema.optionalKey(UUIDSchema),
    }),
  ),
})

export type SharingGroupOrganisationSchema = Schema.Schema.Type<
  typeof SharingGroupOrganisationSchema
>

export const SharingGroupServerSchema = Schema.Struct({
  all_orgs: Schema.optionalKey(Schema.Boolean),
  server_id: Schema.optionalKey(ServerIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  Server: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(ServerIdSchema),
      name: Schema.optionalKey(ServerNameSchema),
    }),
  ),
})

export type SharingGroupServerSchema = Schema.Schema.Type<typeof SharingGroupServerSchema>

export const SharingGroupListItemSchema = Schema.Struct({
  SharingGroup: Schema.optionalKey(SlimSharingGroupSchema),
  Organisation: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(OrganisationIdSchema),
      name: Schema.optionalKey(OrganisationNameSchema),
      uuid: Schema.optionalKey(UUIDSchema),
    }),
  ),
  SharingGroupOrg: Schema.optionalKey(Schema.Array(SharingGroupOrganisationSchema)),
  SharingGroupServer: Schema.optionalKey(Schema.Array(SharingGroupServerSchema)),
  editable: Schema.optionalKey(Schema.Boolean),
  deletable: Schema.optionalKey(Schema.Boolean),
})

export type SharingGroupListItemSchema = Schema.Schema.Type<typeof SharingGroupListItemSchema>

export const SharingGroupBlueprintEditSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'String encoded JSON. Supported operands are OR, AND and NOT. Supported filters, as single values or list, are: org_id, org_uuid, org_name, org_nationality, org_sector, org_type, sharing_group_id and sharing_group_uuid.',
      jsonSchemaExamples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    }),
  ),
})

export type SharingGroupBlueprintEditSchema = Schema.Schema.Type<
  typeof SharingGroupBlueprintEditSchema
>

export const SharingGroupBlueprintAddSchema = Schema.Struct({
  SharingGroupBlueprint: Schema.optionalKey(
    (() => {
      const M0 = SharingGroupBlueprintEditSchema
      const M1 = Schema.Struct({ sharing_group_id: Schema.optionalKey(SharingGroupIntIdSchema) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type SharingGroupBlueprintAddSchema = Schema.Schema.Type<
  typeof SharingGroupBlueprintAddSchema
>

export const FullSharingGroupBlueprintSchema = Schema.Struct({
  id: Schema.optionalKey(SharingGroupBlueprintIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  name: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(TimestampSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  org_id: Schema.optionalKey(OrganisationIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
  rules: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"AND":{"OR":{"org_id":[1,2],"org_uuid":["3e0d3fc7-972a-4788-9161-cc250df116f9","26f07156-948c-4b7f-ac2c-921e29a319b4"],"org_name":"Example name","org_sector":"Example sector","org_type":"Example Type","sharing_group_id":5,"sharing_group_uuid":"bc8cd878-c22e-400b-892a-e204d5f1d4bd","org_nationality":["Example nationality 1","Example nationality 2"]},"NOT":{"org_nationality":["Example nationality a","Example nationality b"]}}}',
      ],
    }),
  ),
})

export type FullSharingGroupBlueprintSchema = Schema.Schema.Type<
  typeof FullSharingGroupBlueprintSchema
>

export const LogActionTypeSchema = Schema.Literals([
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

export type LogActionTypeSchema = Schema.Schema.Type<typeof LogActionTypeSchema>

export const LogIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type LogIdSchema = Schema.Schema.Type<typeof LogIdSchema>

export const LogTitleSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Attribute (448272) from Event (1): Other/text foo'],
})

export type LogTitleSchema = Schema.Schema.Type<typeof LogTitleSchema>

export const LogChangeSchema = Schema.String.annotate({
  jsonSchemaExamples: ['name () => (ORGNAME)'],
})

export type LogChangeSchema = Schema.Schema.Type<typeof LogChangeSchema>

export const LogDescriptionSchema = Schema.String.annotate({
  jsonSchemaExamples: ['Organisation "ORGNAME" (1) added by User "SYSTEM" (0).'],
})

export type LogDescriptionSchema = Schema.Schema.Type<typeof LogDescriptionSchema>

export const ModelNameSchema = Schema.Literals([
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

export type ModelNameSchema = Schema.Schema.Type<typeof ModelNameSchema>

export const ModelIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type ModelIdSchema = Schema.Schema.Type<typeof ModelIdSchema>

export const LogSchema = Schema.Struct({
  id: Schema.optionalKey(LogIdSchema),
  title: Schema.optionalKey(LogTitleSchema),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  model: Schema.optionalKey(ModelNameSchema),
  model_id: Schema.optionalKey(ModelIdSchema),
  action: Schema.optionalKey(LogActionTypeSchema),
  user_id: Schema.optionalKey(UserIdSchema),
  change: Schema.optionalKey(LogChangeSchema),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  org: Schema.optionalKey(OrganisationNameSchema),
  description: Schema.optionalKey(LogDescriptionSchema),
  ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['10.0.0.10'] })),
})

export type LogSchema = Schema.Schema.Type<typeof LogSchema>

export const EnrichModulesListSchema = Schema.StructWithRest(
  Schema.Struct({
    reversedns: Schema.optionalKey(Schema.Boolean),
    sigma_syntax_validator: Schema.optionalKey(Schema.Boolean),
    ods_enrich: Schema.optionalKey(Schema.Boolean),
    recordedfuture: Schema.optionalKey(Schema.Boolean),
    eupi: Schema.optionalKey(Schema.Boolean),
    docx_enrich: Schema.optionalKey(Schema.Boolean),
    passivetotal: Schema.optionalKey(Schema.Boolean),
    abuseipdb: Schema.optionalKey(Schema.Boolean),
    ransomcoindb: Schema.optionalKey(Schema.Boolean),
    domaintools: Schema.optionalKey(Schema.Boolean),
    crowdstrike_falcon: Schema.optionalKey(Schema.Boolean),
    google_safe_browsing: Schema.optionalKey(Schema.Boolean),
    geoip_country: Schema.optionalKey(Schema.Boolean),
    joesandbox_query: Schema.optionalKey(Schema.Boolean),
    crowdsec: Schema.optionalKey(Schema.Boolean),
    geoip_asn: Schema.optionalKey(Schema.Boolean),
    rbl: Schema.optionalKey(Schema.Boolean),
    yeti: Schema.optionalKey(Schema.Boolean),
    ocr_enrich: Schema.optionalKey(Schema.Boolean),
    onyphe: Schema.optionalKey(Schema.Boolean),
    odt_enrich: Schema.optionalKey(Schema.Boolean),
    socialscan: Schema.optionalKey(Schema.Boolean),
    sophoslabs_intelix: Schema.optionalKey(Schema.Boolean),
    mmdb_lookup: Schema.optionalKey(Schema.Boolean),
    vmray_submit: Schema.optionalKey(Schema.Boolean),
    trustar_enrich: Schema.optionalKey(Schema.Boolean),
    ipinfo: Schema.optionalKey(Schema.Boolean),
    backscatter_io: Schema.optionalKey(Schema.Boolean),
    ipasn: Schema.optionalKey(Schema.Boolean),
    urlscan: Schema.optionalKey(Schema.Boolean),
    threatcrowd: Schema.optionalKey(Schema.Boolean),
    html_to_markdown: Schema.optionalKey(Schema.Boolean),
    yara_query: Schema.optionalKey(Schema.Boolean),
    sigma_queries: Schema.optionalKey(Schema.Boolean),
    xforceexchange: Schema.optionalKey(Schema.Boolean),
    whois: Schema.optionalKey(Schema.Boolean),
    pdf_enrich: Schema.optionalKey(Schema.Boolean),
    threatfox: Schema.optionalKey(Schema.Boolean),
    clamav: Schema.optionalKey(Schema.Boolean),
    vmware_nsx: Schema.optionalKey(Schema.Boolean),
    'sigmf-expand': Schema.optionalKey(Schema.Boolean),
    urlhaus: Schema.optionalKey(Schema.Boolean),
    stix2_pattern_syntax_validator: Schema.optionalKey(Schema.Boolean),
    censys_enrich: Schema.optionalKey(Schema.Boolean),
    variotdbs: Schema.optionalKey(Schema.Boolean),
    joesandbox_submit: Schema.optionalKey(Schema.Boolean),
    virustotal_public: Schema.optionalKey(Schema.Boolean),
    macaddress_io: Schema.optionalKey(Schema.Boolean),
    mcafee_insights_enrich: Schema.optionalKey(Schema.Boolean),
    countrycode: Schema.optionalKey(Schema.Boolean),
    shodan: Schema.optionalKey(Schema.Boolean),
    dnsdb_query: Schema.optionalKey(Schema.Boolean),
    greynoise: Schema.optionalKey(Schema.Boolean),
    xlsx_enrich: Schema.optionalKey(Schema.Boolean),
    lastline_submit: Schema.optionalKey(Schema.Boolean),
    assemblyline_submit: Schema.optionalKey(Schema.Boolean),
    hashlookup: Schema.optionalKey(Schema.Boolean),
    apivoid: Schema.optionalKey(Schema.Boolean),
    lastline_query: Schema.optionalKey(Schema.Boolean),
    eql: Schema.optionalKey(Schema.Boolean),
    cuckoo_submit: Schema.optionalKey(Schema.Boolean),
    hyasinsight: Schema.optionalKey(Schema.Boolean),
    assemblyline_query: Schema.optionalKey(Schema.Boolean),
    circl_passivedns: Schema.optionalKey(Schema.Boolean),
    securitytrails: Schema.optionalKey(Schema.Boolean),
    hashdd: Schema.optionalKey(Schema.Boolean),
    geoip_city: Schema.optionalKey(Schema.Boolean),
    qrcode: Schema.optionalKey(Schema.Boolean),
    sourcecache: Schema.optionalKey(Schema.Boolean),
    threatminer: Schema.optionalKey(Schema.Boolean),
    cytomic_orion: Schema.optionalKey(Schema.Boolean),
    iprep: Schema.optionalKey(Schema.Boolean),
    qintel_qsentry: Schema.optionalKey(Schema.Boolean),
    wiki: Schema.optionalKey(Schema.Boolean),
    cve: Schema.optionalKey(Schema.Boolean),
    btc_scam_check: Schema.optionalKey(Schema.Boolean),
    whoisfreaks: Schema.optionalKey(Schema.Boolean),
    google_search: Schema.optionalKey(Schema.Boolean),
    malwarebazaar: Schema.optionalKey(Schema.Boolean),
    intel471: Schema.optionalKey(Schema.Boolean),
    btc_steroids: Schema.optionalKey(Schema.Boolean),
    mwdb: Schema.optionalKey(Schema.Boolean),
    dbl_spamhaus: Schema.optionalKey(Schema.Boolean),
    onyphe_full: Schema.optionalKey(Schema.Boolean),
    ipqs_fraud_and_risk_scoring: Schema.optionalKey(Schema.Boolean),
    farsight_passivedns: Schema.optionalKey(Schema.Boolean),
    cve_advanced: Schema.optionalKey(Schema.Boolean),
    cpe: Schema.optionalKey(Schema.Boolean),
    'passive-ssh': Schema.optionalKey(Schema.Boolean),
    vulners: Schema.optionalKey(Schema.Boolean),
    yara_syntax_validator: Schema.optionalKey(Schema.Boolean),
    jinja_template_rendering: Schema.optionalKey(Schema.Boolean),
    virustotal: Schema.optionalKey(Schema.Boolean),
    macvendors: Schema.optionalKey(Schema.Boolean),
    vulndb: Schema.optionalKey(Schema.Boolean),
    circl_passivessl: Schema.optionalKey(Schema.Boolean),
    dns: Schema.optionalKey(Schema.Boolean),
    otx: Schema.optionalKey(Schema.Boolean),
    bgpranking: Schema.optionalKey(Schema.Boolean),
    extract_url_components: Schema.optionalKey(Schema.Boolean),
    'intelmq_eventdb.experimental': Schema.optionalKey(Schema.Boolean),
    apiosintds: Schema.optionalKey(Schema.Boolean),
    pptx_enrich: Schema.optionalKey(Schema.Boolean),
    hibp: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'reversedns',
        'sigma_syntax_validator',
        'ods_enrich',
        'recordedfuture',
        'eupi',
        'docx_enrich',
        'passivetotal',
        'abuseipdb',
        'ransomcoindb',
        'domaintools',
        'crowdstrike_falcon',
        'google_safe_browsing',
        'geoip_country',
        'joesandbox_query',
        'crowdsec',
        'geoip_asn',
        'rbl',
        'yeti',
        'ocr_enrich',
        'onyphe',
        'odt_enrich',
        'socialscan',
        'sophoslabs_intelix',
        'mmdb_lookup',
        'vmray_submit',
        'trustar_enrich',
        'ipinfo',
        'backscatter_io',
        'ipasn',
        'urlscan',
        'threatcrowd',
        'html_to_markdown',
        'yara_query',
        'sigma_queries',
        'xforceexchange',
        'whois',
        'pdf_enrich',
        'threatfox',
        'clamav',
        'vmware_nsx',
        'sigmf-expand',
        'urlhaus',
        'stix2_pattern_syntax_validator',
        'censys_enrich',
        'variotdbs',
        'joesandbox_submit',
        'virustotal_public',
        'macaddress_io',
        'mcafee_insights_enrich',
        'countrycode',
        'shodan',
        'dnsdb_query',
        'greynoise',
        'xlsx_enrich',
        'lastline_submit',
        'assemblyline_submit',
        'hashlookup',
        'apivoid',
        'lastline_query',
        'eql',
        'cuckoo_submit',
        'hyasinsight',
        'assemblyline_query',
        'circl_passivedns',
        'securitytrails',
        'hashdd',
        'geoip_city',
        'qrcode',
        'sourcecache',
        'threatminer',
        'cytomic_orion',
        'iprep',
        'qintel_qsentry',
        'wiki',
        'cve',
        'btc_scam_check',
        'whoisfreaks',
        'google_search',
        'malwarebazaar',
        'intel471',
        'btc_steroids',
        'mwdb',
        'dbl_spamhaus',
        'onyphe_full',
        'ipqs_fraud_and_risk_scoring',
        'farsight_passivedns',
        'cve_advanced',
        'cpe',
        'passive-ssh',
        'vulners',
        'yara_syntax_validator',
        'jinja_template_rendering',
        'virustotal',
        'macvendors',
        'vulndb',
        'circl_passivessl',
        'dns',
        'otx',
        'bgpranking',
        'extract_url_components',
        'intelmq_eventdb.experimental',
        'apiosintds',
        'pptx_enrich',
        'hibp',
      ].includes(key),
    ),
  ),
)

export type EnrichModulesListSchema = Schema.Schema.Type<typeof EnrichModulesListSchema>

export const MicroTimestampSchema = Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
  jsonSchemaExamples: ['1581984000000000'],
})

export type MicroTimestampSchema = Schema.Schema.Type<typeof MicroTimestampSchema>

export const ExtendingRestSearchFlagSchema = Schema.Boolean.annotate({
  description:
    'Whether to include events that are extending another one. If set to 1, only events extending another will be returned. If set to 0, only events that are not extending another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendingRestSearchFlagSchema = Schema.Schema.Type<typeof ExtendingRestSearchFlagSchema>

export const ExtendedRestSearchFlagSchema = Schema.Boolean.annotate({
  description:
    'Whether to include events that are extended by another one. If set to 1, only events extended by another will be returned. If set to 0, only events that are not extended by another will be returned. Omit or [0,1] to disregard extension state.',
})

export type ExtendedRestSearchFlagSchema = Schema.Schema.Type<typeof ExtendedRestSearchFlagSchema>

export const LocalSchema = Schema.Literals([0, 1]).pipe(
  Schema.withDecodingDefault(Effect.succeed(0)),
)

export type LocalSchema = Schema.Schema.Type<typeof LocalSchema>

export const IsReadOnlySchema = Schema.Boolean

export type IsReadOnlySchema = Schema.Schema.Type<typeof IsReadOnlySchema>

export const SortSearchFieldSchema = Schema.NullOr(Schema.String).annotate({
  description: 'Field to be used to sort the result',
  jsonSchemaExamples: ['timestamp'],
})

export type SortSearchFieldSchema = Schema.Schema.Type<typeof SortSearchFieldSchema>

export const DirectionSearchFieldSchema = Schema.NullOr(Schema.Literals(['asc', 'desc']))
  .pipe(Schema.withDecodingDefault(Effect.succeed('asc')))
  .annotate({ description: 'Sort direction of the result' })

export type DirectionSearchFieldSchema = Schema.Schema.Type<typeof DirectionSearchFieldSchema>

export const DateIntervalRestSearchFilterSchema = Schema.Array(DateRestSearchFilterSchema)
  .check(Schema.isBetweenLength(2, 2))
  .annotate({ description: 'Interval described by two dates' })

export type DateIntervalRestSearchFilterSchema = Schema.Schema.Type<
  typeof DateIntervalRestSearchFilterSchema
>

export const ExcludeLocalTagsRestSearchFilterSchema = Schema.NullOr(Schema.Boolean).annotate({
  description: 'Exclude local tags from the export',
})

export type ExcludeLocalTagsRestSearchFilterSchema = Schema.Schema.Type<
  typeof ExcludeLocalTagsRestSearchFilterSchema
>

export const ModelOverridesRestSearchFilterSchema = DecayingModelParametersSchema

export type ModelOverridesRestSearchFilterSchema = Schema.Schema.Type<
  typeof ModelOverridesRestSearchFilterSchema
>

export const EventsRestSearchReturnFormatSchema = Schema.Literals([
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
]).annotate({ description: 'Format of the response payload' })

export type EventsRestSearchReturnFormatSchema = Schema.Schema.Type<
  typeof EventsRestSearchReturnFormatSchema
>

export const AuthKeyIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type AuthKeyIdSchema = Schema.Schema.Type<typeof AuthKeyIdSchema>

export const AuthKeySchema = Schema.Struct({
  id: Schema.optionalKey(AuthKeyIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  authkey_start: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ),
  ),
  authkey_end: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 4, {
        expected: 'a string of at most 4 characters',
      }),
    ),
  ),
  created: Schema.optionalKey(TimestampSchema),
  expiration: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: ['1970-01-01 00:00:00'] }),
  ),
  read_only: Schema.optionalKey(IsReadOnlySchema),
  user_id: Schema.optionalKey(UserIdSchema),
  comment: Schema.optionalKey(Schema.String),
  allowed_ips: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.String.annotate({ description: 'IP address', jsonSchemaExamples: ['127.0.0.1'] }),
      ),
    ),
  ),
  last_used: Schema.optionalKey(NullableTimestampSchema),
})

export type AuthKeySchema = Schema.Schema.Type<typeof AuthKeySchema>

export const ApiErrorSchema = Schema.Struct({
  name: Schema.String,
  message: Schema.String,
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes'] }),
})

export type ApiErrorSchema = Schema.Schema.Type<typeof ApiErrorSchema>

export const UnauthorizedApiErrorSchema = Schema.Struct({
  name: Schema.String.annotate({
    jsonSchemaExamples: [
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
    ],
  }),
  message: Schema.String.annotate({
    jsonSchemaExamples: [
      'Authentication failed. Please make sure you pass the API key of an API enabled user along in the Authorization header.',
    ],
  }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes'] }),
})

export type UnauthorizedApiErrorSchema = Schema.Schema.Type<typeof UnauthorizedApiErrorSchema>

export const NotFoundApiErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Invalid attribute'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['Invalid attribute'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/attributes/1234'] }),
})

export type NotFoundApiErrorSchema = Schema.Schema.Type<typeof NotFoundApiErrorSchema>

export const NotFoundUserTotpDeleteErrorSchema = Schema.Struct({
  name: Schema.String.annotate({ jsonSchemaExamples: ['Invalid user'] }),
  message: Schema.String.annotate({ jsonSchemaExamples: ['Invalid user'] }),
  url: Schema.String.annotate({ jsonSchemaExamples: ['/users/totp_delete/1'] }),
})

export type NotFoundUserTotpDeleteErrorSchema = Schema.Schema.Type<
  typeof NotFoundUserTotpDeleteErrorSchema
>

export const CollectionIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type CollectionIdSchema = Schema.Schema.Type<typeof CollectionIdSchema>

export const CollectionElementIdSchema = Schema.String.check(
  Schema.isPattern(/^\d+$/),
  Schema.makeFilter((input) => [...input].length <= 10, {
    expected: 'a string of at most 10 characters',
  }),
).annotate({ jsonSchemaExamples: ['12345'] })

export type CollectionElementIdSchema = Schema.Schema.Type<typeof CollectionElementIdSchema>

export const CollectionTypeSchema = Schema.Literals([
  'campaign',
  'intrusion_set',
  'named_threat',
  'other',
  'research',
])

export type CollectionTypeSchema = Schema.Schema.Type<typeof CollectionTypeSchema>

export const CollectionDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 16777215, {
    expected: 'a string of at most 16777215 characters',
  }),
).annotate({ jsonSchemaExamples: ['This is a dummy description, for a collection about Aiur.'] })

export type CollectionDescriptionSchema = Schema.Schema.Type<typeof CollectionDescriptionSchema>

export const BaseCollectionSchema = Schema.Struct({
  type: Schema.optionalKey(CollectionTypeSchema),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 191, {
        expected: 'a string of at most 191 characters',
      }),
    ).annotate({ jsonSchemaExamples: ['APT Campaign Collection'] }),
  ),
  description: Schema.optionalKey(CollectionDescriptionSchema),
  distribution: Schema.optionalKey(DistributionLevelIdSchema),
  sharing_group_id: Schema.optionalKey(SharingGroupIdSchema),
})

export type BaseCollectionSchema = Schema.Schema.Type<typeof BaseCollectionSchema>

export const CollectionAddEditSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(CollectionIdSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    orgc_id: Schema.optionalKey(OrganisationIdSchema),
    uuid: Schema.optionalKey(UUIDSchema),
    created: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    modified: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    user_id: Schema.optionalKey(UserIdSchema),
  })
  const M1 = BaseCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionAddEditSchema = Schema.Schema.Type<typeof CollectionAddEditSchema>

export const CollectionFullNoElementsSchema = (() => {
  const M0 = Schema.Struct({
    id: Schema.optionalKey(CollectionIdSchema),
    org_id: Schema.optionalKey(OrganisationIdSchema),
    orgc_id: Schema.optionalKey(OrganisationIdSchema),
    uuid: Schema.optionalKey(UUIDSchema),
    created: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    modified: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['2024-03-19 11:10:24'] }),
    ),
    Org: Schema.optionalKey(EventOrganisationSchema),
    Orgc: Schema.optionalKey(EventOrganisationSchema),
  })
  const M1 = BaseCollectionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionFullNoElementsSchema = Schema.Schema.Type<
  typeof CollectionFullNoElementsSchema
>

export const CollectionElementDescriptionSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 16777215, {
    expected: 'a string of at most 16777215 characters',
  }),
).annotate({ jsonSchemaExamples: ['This is a dummy description, for a collection element.'] })

export type CollectionElementDescriptionSchema = Schema.Schema.Type<
  typeof CollectionElementDescriptionSchema
>

export const CollectionElementSchema = Schema.Struct({
  id: Schema.optionalKey(CollectionElementIdSchema),
  uuid: Schema.optionalKey(UUIDSchema),
  collection_id: Schema.optionalKey(CollectionIdSchema),
  element_uuid: Schema.optionalKey(UUIDSchema),
  element_type: Schema.optionalKey(Schema.Literals(['Event', 'GalaxyCluster'])),
  description: Schema.optionalKey(CollectionElementDescriptionSchema),
})

export type CollectionElementSchema = Schema.Schema.Type<typeof CollectionElementSchema>

export const CollectionElementListSchema = Schema.Array(CollectionElementSchema)

export type CollectionElementListSchema = Schema.Schema.Type<typeof CollectionElementListSchema>

export const CollectionFullSchema = (() => {
  const M0 = Schema.Struct({ CollectionElement: Schema.optionalKey(CollectionElementListSchema) })
  const M1 = CollectionFullNoElementsSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type CollectionFullSchema = Schema.Schema.Type<typeof CollectionFullSchema>
