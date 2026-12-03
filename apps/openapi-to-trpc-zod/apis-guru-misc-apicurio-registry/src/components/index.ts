import * as z from 'zod'

export const ArtifactDescriptionSchema = z
  .string()
  .meta({ description: 'Description of the artifact.', examples: ['"Artifact description"'] })

export type ArtifactDescriptionSchema = z.infer<typeof ArtifactDescriptionSchema>

export const ArtifactIdSchema = z
  .string()
  .meta({ description: 'The ID of a single artifact.', examples: ['"example-artifact"'] })

export type ArtifactIdSchema = z.infer<typeof ArtifactIdSchema>

export const GroupIdSchema = z
  .string()
  .meta({ description: 'An ID of a single artifact group.', examples: ['"my-group"'] })

export type GroupIdSchema = z.infer<typeof GroupIdSchema>

export const PropertiesSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'User-defined name-value pairs. Name and value must be strings.' })

export type PropertiesSchema = z.infer<typeof PropertiesSchema>

export const ArtifactReferenceSchema = z
  .object({
    artifactId: z.string(),
    groupId: z.string(),
    name: z.string(),
    version: z.string().exactOptional(),
  })
  .meta({
    description:
      'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
    examples: [
      {
        artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
        groupId: 'mygroup',
        name: 'foo.bar.Open',
        version: '2',
      },
    ],
  })

export type ArtifactReferenceSchema = z.infer<typeof ArtifactReferenceSchema>

export const ArtifactStateSchema = z
  .enum(['ENABLED', 'DISABLED', 'DEPRECATED'])
  .meta({
    description:
      'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
  })

export type ArtifactStateSchema = z.infer<typeof ArtifactStateSchema>

export const ArtifactTypeSchema = z.string().meta({ description: '', examples: ['AVRO'] })

export type ArtifactTypeSchema = z.infer<typeof ArtifactTypeSchema>

export const ArtifactMetaDataSchema = z
  .looseObject({
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    description: z.string().exactOptional(),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
    id: ArtifactIdSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    modifiedBy: z.string(),
    modifiedOn: z.iso.datetime({ offset: true }),
    name: z.string().exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    references: z.array(ArtifactReferenceSchema).meta({ description: '' }).exactOptional(),
    state: ArtifactStateSchema.meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    version: z.string().meta({ description: '' }),
  })
  .refine((val) => ['group'].every((key) => key in val))
  .meta({
    description: '',
    examples: [
      {
        contentId: 82736,
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        description: 'Description of the artifact',
        globalId: 12984719247,
        groupId: 'My-Group',
        id: 'Procurement-Invoice',
        labels: ['label-1', 'label-2'],
        modifiedBy: 'user2',
        modifiedOn: '2019-07-19T15:09:00Z',
        name: 'Artifact Name',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
        references: [
          {
            artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
            groupId: 'mygroup',
            name: 'foo.bar.Open',
            version: 2,
          },
        ],
        type: 'AVRO',
        version: 18,
      },
    ],
  })

export type ArtifactMetaDataSchema = z.infer<typeof ArtifactMetaDataSchema>

export const ArtifactNameSchema = z
  .string()
  .meta({ description: 'Name of the artifact.', examples: ['"Artifact name"'] })

export type ArtifactNameSchema = z.infer<typeof ArtifactNameSchema>

export const ArtifactOwnerSchema = z
  .object({ owner: z.string().exactOptional() })
  .meta({ description: 'Describes the ownership of an artifact.', examples: [{ owner: 'bwayne' }] })

export type ArtifactOwnerSchema = z.infer<typeof ArtifactOwnerSchema>

export const SearchedArtifactSchema = z
  .looseObject({
    createdBy: z.string().meta({ description: '' }),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    description: z.string().meta({ description: '' }).exactOptional(),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
    id: ArtifactIdSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    modifiedBy: z.string().meta({ description: '' }).exactOptional(),
    modifiedOn: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    name: z.string().meta({ description: '' }).exactOptional(),
    state: ArtifactStateSchema.meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
  })
  .refine((val) => ['group'].every((key) => key in val))
  .meta({
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
    examples: [
      {
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        description: 'Description of the artifact',
        groupId: 'My-Group',
        id: 'Procurement-Invoice',
        labels: ['current', 'internal'],
        name: 'Artifact Name',
        state: 'ENABLED',
        type: 'AVRO',
      },
    ],
  })

export type SearchedArtifactSchema = z.infer<typeof SearchedArtifactSchema>

export const ArtifactSearchResultsSchema = z
  .object({
    artifacts: z
      .array(SearchedArtifactSchema)
      .meta({ description: 'The artifacts returned in the result set.' }),
    count: z
      .int()
      .meta({
        description:
          'The total number of artifacts that matched the query that produced the result set (may be \nmore than the number of artifacts in the result set).',
      }),
  })
  .meta({ description: 'Describes the response received when searching for artifacts.' })

export type ArtifactSearchResultsSchema = z.infer<typeof ArtifactSearchResultsSchema>

export const ArtifactTypeInfoSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: '', examples: [{ name: 'AVRO' }] })

export type ArtifactTypeInfoSchema = z.infer<typeof ArtifactTypeInfoSchema>

export const ConfigurationPropertySchema = z
  .object({
    description: z.string().meta({ description: '' }),
    label: z.string().meta({ description: '' }),
    name: z.string(),
    type: z.string().meta({ description: '' }),
    value: z.string(),
  })
  .meta({
    description: '',
    examples: [
      {
        description:
          'When enabled, the registry will allow only the artifact owner (creator) to modify an artifact.',
        label: 'Owner Only Authorization',
        name: 'registry.auth.owner-only-authorization',
        type: 'boolean',
        value: 'true',
      },
    ],
  })

export type ConfigurationPropertySchema = z.infer<typeof ConfigurationPropertySchema>

export const ContentCreateRequestSchema = z
  .object({
    content: z
      .string()
      .meta({
        description:
          'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
        examples: [''],
      }),
    references: z
      .array(ArtifactReferenceSchema)
      .meta({ description: 'Collection of references to other artifacts.' }),
  })
  .meta({ description: '' })

export type ContentCreateRequestSchema = z.infer<typeof ContentCreateRequestSchema>

export const CreateGroupMetaDataSchema = z
  .object({
    description: z.string().exactOptional(),
    id: z.string().meta({ description: '' }),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        description: 'The description of the artifact.',
        id: 'group-identifier',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type CreateGroupMetaDataSchema = z.infer<typeof CreateGroupMetaDataSchema>

export const DownloadRefSchema = z
  .object({ downloadId: z.string(), href: z.string().exactOptional() })
  .meta({
    description: 'Models a download "link".  Useful for browser use-cases.',
    examples: [
      {
        downloadId: '247-4987490-297845',
        href: 'https://54321.registry.examples.org/apis/registry/v2/downloads/247-4987490-297845',
      },
    ],
  })

export type DownloadRefSchema = z.infer<typeof DownloadRefSchema>

export const EditableMetaDataSchema = z
  .object({
    description: z.string().exactOptional(),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    name: z.string().exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        description: 'The description of the artifact.',
        labels: ['regional', 'global'],
        name: 'Artifact Name',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type EditableMetaDataSchema = z.infer<typeof EditableMetaDataSchema>

export const EncodedArtifactDescriptionSchema = z
  .string()
  .meta({
    description: 'Base64 encoded description of the artifact.',
    examples: ['"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"'],
  })

export type EncodedArtifactDescriptionSchema = z.infer<typeof EncodedArtifactDescriptionSchema>

export const EncodedArtifactNameSchema = z
  .string()
  .meta({
    description: 'Base64 encoded name of the artifact.',
    examples: ['"QXJ0aWZhY3QgbmFtZQo="'],
  })

export type EncodedArtifactNameSchema = z.infer<typeof EncodedArtifactNameSchema>

export const ErrorSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'Full details about the error.  This might contain a server stack trace, for example.',
      })
      .exactOptional(),
    error_code: z.int32().meta({ description: 'The server-side error code.' }).exactOptional(),
    message: z.string().meta({ description: 'The short error message.' }).exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The error name - typically the classname of the exception thrown by the server.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
    examples: [{ error_code: 500, message: 'An error occurred somewhere.' }],
  })

export type ErrorSchema = z.infer<typeof ErrorSchema>

export const FileContentSchema = z.file()

export type FileContentSchema = z.infer<typeof FileContentSchema>

export const GroupMetaDataSchema = z
  .object({
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    description: z.string(),
    id: GroupIdSchema.meta({ description: '' }),
    modifiedBy: z.string(),
    modifiedOn: z.iso.datetime({ offset: true }),
    properties: PropertiesSchema.meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        artifactsType: 'AVRO',
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        description: 'Description of the group',
        id: 'group-identifier',
        modifiedBy: 'user2',
        modifiedOn: '2019-07-19T15:09:00Z',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type GroupMetaDataSchema = z.infer<typeof GroupMetaDataSchema>

export const SearchedGroupSchema = z
  .object({
    createdBy: z.string().meta({ description: '' }),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    description: z.string().meta({ description: '' }),
    id: GroupIdSchema.meta({ description: '' }),
    modifiedBy: z.string().meta({ description: '' }),
    modifiedOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
  })
  .meta({
    description: 'Models a single group from the result set returned when searching for groups.',
    examples: [
      {
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        description: 'Description of the group',
        id: 'My-Group',
        modifiedBy: 'user1',
        modifiedOn: '2019-03-22T12:51:19Z',
        name: 'Group Name',
      },
    ],
  })

export type SearchedGroupSchema = z.infer<typeof SearchedGroupSchema>

export const GroupSearchResultsSchema = z
  .object({
    count: z
      .int()
      .meta({
        description:
          'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
      }),
    groups: z
      .array(SearchedGroupSchema)
      .meta({ description: 'The groups returned in the result set.' }),
  })
  .meta({ description: 'Describes the response received when searching for groups.' })

export type GroupSearchResultsSchema = z.infer<typeof GroupSearchResultsSchema>

export const IfExistsSchema = z
  .enum(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE'])
  .meta({ description: '' })

export type IfExistsSchema = z.infer<typeof IfExistsSchema>

export const LimitsSchema = z
  .object({
    maxArtifactDescriptionLengthChars: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactLabelsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactNameLengthChars: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactPropertiesCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxLabelSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxPropertyKeySizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxPropertyValueSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxRequestsPerSecondCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxSchemaSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxTotalSchemasCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxVersionsPerArtifactCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
    examples: [
      {
        maxArtifactDescriptionLengthChars: -1,
        maxArtifactLabelsCount: -1,
        maxArtifactNameLengthChars: -1,
        maxArtifactPropertiesCount: -1,
        maxArtifactsCount: -1,
        maxLabelSizeBytes: -1,
        maxPropertyKeySizeBytes: -1,
        maxPropertyValueSizeBytes: -1,
        maxRequestsPerSecondCount: -1,
        maxSchemaSizeBytes: -1,
        maxTotalSchemasCount: -1,
        maxVersionsPerArtifactCount: -1,
      },
    ],
  })

export type LimitsSchema = z.infer<typeof LimitsSchema>

export const LogLevelSchema = z
  .enum([
    'DEBUG',
    'TRACE',
    'WARN',
    'ERROR',
    'SEVERE',
    'WARNING',
    'INFO',
    'CONFIG',
    'FINE',
    'FINER',
    'FINEST',
  ])
  .meta({ description: '' })

export type LogLevelSchema = z.infer<typeof LogLevelSchema>

export const LogConfigurationSchema = z
  .object({ level: LogLevelSchema.meta({ description: '' }) })
  .meta({ description: '' })

export type LogConfigurationSchema = z.infer<typeof LogConfigurationSchema>

export const NamedLogConfigurationSchema = z
  .intersection(z.object({ name: z.string().meta({ description: '' }) }), LogConfigurationSchema)
  .meta({ description: '' })

export type NamedLogConfigurationSchema = z.infer<typeof NamedLogConfigurationSchema>

export const RoleTypeSchema = z.enum(['READ_ONLY', 'DEVELOPER', 'ADMIN']).meta({ description: '' })

export type RoleTypeSchema = z.infer<typeof RoleTypeSchema>

export const RoleMappingSchema = z
  .object({
    principalId: z.string().meta({ description: '' }),
    principalName: z
      .string()
      .meta({ description: 'A friendly name for the principal.' })
      .exactOptional(),
    role: RoleTypeSchema.meta({ description: '' }),
  })
  .meta({
    description: 'The mapping between a user/principal and their role.',
    examples: [
      {
        principalId: 'svc_account_84874587_123484',
        principalName: 'famartin-svc-account',
        role: 'READ_ONLY',
      },
    ],
  })

export type RoleMappingSchema = z.infer<typeof RoleMappingSchema>

export const RuleTypeSchema = z
  .enum(['VALIDITY', 'COMPATIBILITY'])
  .meta({ description: '', examples: ['VALIDITY'] })

export type RuleTypeSchema = z.infer<typeof RuleTypeSchema>

export const RuleSchema = z
  .object({ config: z.string(), type: RuleTypeSchema.exactOptional() })
  .meta({ description: '', examples: [{ config: 'FULL', type: 'VALIDITY' }] })

export type RuleSchema = z.infer<typeof RuleSchema>

export const RuleViolationCauseSchema = z
  .object({ context: z.string().exactOptional(), description: z.string().exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        context: '/info/externalDocs[url]',
        description: 'External documentation URL is not valid (it must be formatted as a URL).',
      },
    ],
  })

export type RuleViolationCauseSchema = z.infer<typeof RuleViolationCauseSchema>

export const RuleViolationErrorSchema = z
  .intersection(
    z.object({
      causes: z
        .array(RuleViolationCauseSchema)
        .meta({ description: 'List of rule violation causes.' }),
    }),
    ErrorSchema,
  )
  .meta({
    description:
      'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
    examples: [
      {
        causes: [
          { context: '/info[title]', description: 'API is missing a title' },
          {
            context: '/paths[/invoices]/put[operationId]',
            description: 'Operation IDs must be unique',
          },
        ],
        error_code: 409,
        message: 'Artifact failed validation',
      },
    ],
  })

export type RuleViolationErrorSchema = z.infer<typeof RuleViolationErrorSchema>

export const SearchedVersionSchema = z
  .object({
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    createdBy: z.string().meta({ description: '' }),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    description: z.string().meta({ description: '' }).exactOptional(),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    name: z.string().meta({ description: '' }).exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    references: z.array(ArtifactReferenceSchema).meta({ description: '' }),
    state: ArtifactStateSchema.meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    version: z.string().meta({ description: '' }),
  })
  .meta({
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
    examples: [
      {
        contentId: 62,
        createdBy: 'some text',
        createdOn: '2018-02-10T09:30Z',
        description: 'Description of the artifact version',
        globalId: 37,
        labels: ['current', 'internal'],
        name: 'Artifact Version Name',
        properties: {},
        references: {},
        state: 'ENABLED',
        type: 'AVRO',
        version: 85,
      },
    ],
  })

export type SearchedVersionSchema = z.infer<typeof SearchedVersionSchema>

export const SortBySchema = z.enum(['name', 'createdOn']).meta({ description: '' })

export type SortBySchema = z.infer<typeof SortBySchema>

export const SortOrderSchema = z.enum(['asc', 'desc']).meta({ description: '' })

export type SortOrderSchema = z.infer<typeof SortOrderSchema>

export const SystemInfoSchema = z
  .object({
    builtOn: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        builtOn: '2021-03-19T12:55:00Z',
        description: 'The Apicurio Registry application.',
        name: 'Apicurio Registry (SQL)',
        version: '2.0.0.Final',
      },
    ],
  })

export type SystemInfoSchema = z.infer<typeof SystemInfoSchema>

export const UpdateConfigurationPropertySchema = z
  .object({ value: z.string() })
  .meta({ description: '', examples: [{ value: 'true' }] })

export type UpdateConfigurationPropertySchema = z.infer<typeof UpdateConfigurationPropertySchema>

export const UpdateRoleSchema = z
  .object({ role: RoleTypeSchema })
  .meta({ description: '', examples: [{ role: 'READ_ONLY' }] })

export type UpdateRoleSchema = z.infer<typeof UpdateRoleSchema>

export const UpdateStateSchema = z
  .object({ state: ArtifactStateSchema })
  .meta({ description: '', examples: [{ state: 'DISABLED' }] })

export type UpdateStateSchema = z.infer<typeof UpdateStateSchema>

export const UserInfoSchema = z
  .object({
    admin: z.boolean().exactOptional(),
    developer: z.boolean().exactOptional(),
    displayName: z.string().exactOptional(),
    username: z.string().exactOptional(),
    viewer: z.boolean().exactOptional(),
  })
  .meta({
    description: 'Information about a single user.',
    examples: [
      {
        admin: true,
        developer: false,
        displayName: 'Diana Prince',
        username: 'dprince',
        viewer: false,
      },
    ],
  })

export type UserInfoSchema = z.infer<typeof UserInfoSchema>

export const VersionSchema = z
  .string()
  .meta({
    description:
      'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    examples: ['"3.1.6"'],
  })

export type VersionSchema = z.infer<typeof VersionSchema>

export const VersionMetaDataSchema = z
  .object({
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    description: z.string().exactOptional(),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
    id: ArtifactIdSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    name: z.string().exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    state: ArtifactStateSchema.meta({ description: '' }).exactOptional(),
    type: ArtifactTypeSchema.meta({ description: '' }),
    version: z.string(),
  })
  .meta({
    description: '',
    examples: [
      {
        contentId: 12347,
        createdBy: 'user1',
        createdOn: '2019-05-17T12:00:00Z',
        description: 'The description of the artifact',
        globalId: 183282932983,
        groupId: 'My-Group',
        id: 'my-artifact-id',
        labels: ['label-1', 'label-2'],
        name: 'Artifact Name',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
        references: [
          {
            artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
            groupId: 'mygroup',
            name: 'foo.bar.Open',
            version: 2,
          },
        ],
        type: 'PROTOBUF',
        version: 1221432,
      },
    ],
  })

export type VersionMetaDataSchema = z.infer<typeof VersionMetaDataSchema>

export const VersionSearchResultsSchema = z
  .object({
    count: z
      .int()
      .meta({
        description:
          'The total number of versions that matched the query (may be more than the number of versions\nreturned in the result set).',
      }),
    versions: z
      .array(SearchedVersionSchema)
      .meta({ description: 'The collection of artifact versions returned in the result set.' }),
  })
  .meta({ description: 'Describes the response received when searching for artifacts.' })

export type VersionSearchResultsSchema = z.infer<typeof VersionSearchResultsSchema>
