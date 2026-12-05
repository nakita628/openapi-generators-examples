import * as z from 'zod'

export const PropertiesSchema = z
  .record(z.string(), z.string())
  .meta({ description: 'User-defined name-value pairs. Name and value must be strings.' })

export type PropertiesSchema = z.infer<typeof PropertiesSchema>

export const EditableMetaDataSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        name: 'Artifact Name',
        description: 'The description of the artifact.',
        labels: ['regional', 'global'],
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type EditableMetaDataSchema = z.infer<typeof EditableMetaDataSchema>

export const RuleTypeSchema = z
  .enum(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE'])
  .meta({ description: '', examples: ['VALIDITY'] })

export type RuleTypeSchema = z.infer<typeof RuleTypeSchema>

export const RuleSchema = z
  .object({ config: z.string(), type: RuleTypeSchema.exactOptional() })
  .meta({ description: '', examples: [{ type: 'VALIDITY', config: 'FULL' }] })

export type RuleSchema = z.infer<typeof RuleSchema>

export const ErrorSchema = z
  .object({
    message: z.string().meta({ description: 'The short error message.' }).exactOptional(),
    error_code: z.int32().meta({ description: 'The server-side error code.' }).exactOptional(),
    detail: z
      .string()
      .meta({
        description:
          'Full details about the error.  This might contain a server stack trace, for example.',
      })
      .exactOptional(),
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

export const AuthErrorSchema = z
  .object({
    detail: z
      .string()
      .meta({
        description:
          'A human-readable explanation specific to this occurrence of the problem. Typically includes the exception class name and message.',
        examples: ['UnauthorizedException: User is not authenticated.'],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'A short, human-readable summary of the problem type.',
        examples: ['User is not authenticated.'],
      }),
    status: z
      .int32()
      .meta({ description: 'The HTTP status code (401 for Unauthorized, 403 for Forbidden).' }),
    name: z
      .string()
      .meta({
        description: 'The name of the error, typically the server exception class name.',
        examples: ['UnauthorizedException'],
      })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description: 'A URI reference [RFC3986] that identifies the problem type (optional).',
      })
      .exactOptional(),
    instance: z
      .string()
      .meta({
        description:
          'A URI reference that identifies the specific occurrence of the problem (optional).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Error response returned when authentication fails (401) or authorization is denied (403).',
    examples: [
      {
        detail: 'UnauthorizedException: User is not authenticated.',
        title: 'User is not authenticated.',
        status: 401,
        name: 'UnauthorizedException',
      },
    ],
  })

export type AuthErrorSchema = z.infer<typeof AuthErrorSchema>

export const ArtifactTypeSchema = z.string().meta({ description: '', examples: ['AVRO'] })

export type ArtifactTypeSchema = z.infer<typeof ArtifactTypeSchema>

export const ArtifactTypeInfoSchema = z
  .object({ name: z.string().exactOptional() })
  .meta({ description: '', examples: [{ name: 'AVRO' }] })

export type ArtifactTypeInfoSchema = z.infer<typeof ArtifactTypeInfoSchema>

export const ArtifactStateSchema = z
  .enum(['ENABLED', 'DISABLED', 'DEPRECATED'])
  .meta({
    description:
      'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
  })

export type ArtifactStateSchema = z.infer<typeof ArtifactStateSchema>

export const UpdateStateSchema = z
  .object({ state: ArtifactStateSchema })
  .meta({ description: '', examples: [{ state: 'DISABLED' }] })

export type UpdateStateSchema = z.infer<typeof UpdateStateSchema>

export const ArtifactIdSchema = z
  .string()
  .meta({ description: 'The ID of a single artifact.', examples: ['"example-artifact"'] })

export type ArtifactIdSchema = z.infer<typeof ArtifactIdSchema>

export const GroupIdSchema = z
  .string()
  .meta({ description: 'An ID of a single artifact group.', examples: ['"my-group"'] })

export type GroupIdSchema = z.infer<typeof GroupIdSchema>

export const SearchedArtifactSchema = z
  .looseObject({
    id: ArtifactIdSchema.meta({ description: '' }),
    name: z.string().meta({ description: '' }).exactOptional(),
    description: z.string().meta({ description: '' }).exactOptional(),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    createdBy: z.string().meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    state: ArtifactStateSchema.meta({ description: '' }),
    modifiedOn: z.iso.datetime({ offset: true }).meta({ description: '' }).exactOptional(),
    modifiedBy: z.string().meta({ description: '' }).exactOptional(),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
  })
  .refine((val) => ['group'].every((key) => Object.hasOwn(val, key)))
  .meta({
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
    examples: [
      {
        groupId: 'My-Group',
        id: 'Procurement-Invoice',
        name: 'Artifact Name',
        description: 'Description of the artifact',
        labels: ['current', 'internal'],
        type: 'AVRO',
        state: 'ENABLED',
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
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

export const SortOrderSchema = z.enum(['asc', 'desc']).meta({ description: '' })

export type SortOrderSchema = z.infer<typeof SortOrderSchema>

export const ArtifactReferenceSchema = z
  .object({
    groupId: z.string(),
    artifactId: z.string(),
    version: z.string().exactOptional(),
    name: z.string(),
  })
  .meta({
    description:
      'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
    examples: [
      {
        groupId: 'mygroup',
        artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
        version: '2',
        name: 'foo.bar.Open',
      },
    ],
  })

export type ArtifactReferenceSchema = z.infer<typeof ArtifactReferenceSchema>

export const SearchedVersionSchema = z
  .object({
    name: z.string().meta({ description: '' }).exactOptional(),
    description: z.string().meta({ description: '' }).exactOptional(),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    createdBy: z.string().meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    state: ArtifactStateSchema.meta({ description: '' }),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    version: z.string().meta({ description: '' }),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    references: z.array(ArtifactReferenceSchema).meta({ description: '' }),
  })
  .meta({
    description:
      'Models a single artifact from the result set returned when searching for artifacts.',
    examples: [
      {
        name: 'Artifact Version Name',
        description: 'Description of the artifact version',
        labels: ['current', 'internal'],
        type: 'AVRO',
        state: 'ENABLED',
        createdOn: '2018-02-10T09:30Z',
        createdBy: 'some text',
        globalId: 37,
        version: 85,
        properties: {},
        contentId: 62,
        references: {},
      },
    ],
  })

export type SearchedVersionSchema = z.infer<typeof SearchedVersionSchema>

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

export const RuleViolationCauseSchema = z
  .object({ description: z.string().exactOptional(), context: z.string().exactOptional() })
  .meta({
    description: '',
    examples: [
      {
        description: 'External documentation URL is not valid (it must be formatted as a URL).',
        context: '/info/externalDocs[url]',
      },
    ],
  })

export type RuleViolationCauseSchema = z.infer<typeof RuleViolationCauseSchema>

export const VersionSchema = z
  .string()
  .meta({
    description:
      'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
    examples: ['"3.1.6"'],
  })

export type VersionSchema = z.infer<typeof VersionSchema>

export const IfExistsSchema = z
  .enum(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE'])
  .meta({ description: '' })

export type IfExistsSchema = z.infer<typeof IfExistsSchema>

export const SortBySchema = z.enum(['name', 'createdOn']).meta({ description: '' })

export type SortBySchema = z.infer<typeof SortBySchema>

export const SystemInfoSchema = z
  .object({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    version: z.string().exactOptional(),
    builtOn: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({
    description: '',
    examples: [
      {
        name: 'Apicurio Registry (SQL)',
        description: 'The Apicurio Registry application.',
        version: '2.0.0.Final',
        builtOn: '2021-03-19T12:55:00Z',
      },
    ],
  })

export type SystemInfoSchema = z.infer<typeof SystemInfoSchema>

export const FileContentSchema = z.file()

export type FileContentSchema = z.infer<typeof FileContentSchema>

export const RoleTypeSchema = z.enum(['READ_ONLY', 'DEVELOPER', 'ADMIN']).meta({ description: '' })

export type RoleTypeSchema = z.infer<typeof RoleTypeSchema>

export const RoleMappingSchema = z
  .object({
    principalId: z.string().meta({ description: '' }),
    role: RoleTypeSchema.meta({ description: '' }),
    principalName: z
      .string()
      .meta({ description: 'A friendly name for the principal.' })
      .exactOptional(),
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

export const UpdateRoleSchema = z
  .object({ role: RoleTypeSchema })
  .meta({ description: '', examples: [{ role: 'READ_ONLY' }] })

export type UpdateRoleSchema = z.infer<typeof UpdateRoleSchema>

export const UserInfoSchema = z
  .object({
    username: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    admin: z.boolean().exactOptional(),
    developer: z.boolean().exactOptional(),
    viewer: z.boolean().exactOptional(),
  })
  .meta({
    description: 'Information about a single user.',
    examples: [
      {
        username: 'dprince',
        displayName: 'Diana Prince',
        admin: true,
        developer: false,
        viewer: false,
      },
    ],
  })

export type UserInfoSchema = z.infer<typeof UserInfoSchema>

export const EncodedArtifactNameSchema = z
  .string()
  .meta({
    description: 'Base64 encoded name of the artifact.',
    examples: ['"QXJ0aWZhY3QgbmFtZQo="'],
  })

export type EncodedArtifactNameSchema = z.infer<typeof EncodedArtifactNameSchema>

export const EncodedArtifactDescriptionSchema = z
  .string()
  .meta({
    description: 'Base64 encoded description of the artifact.',
    examples: ['"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"'],
  })

export type EncodedArtifactDescriptionSchema = z.infer<typeof EncodedArtifactDescriptionSchema>

export const ArtifactNameSchema = z
  .string()
  .meta({ description: 'Name of the artifact.', examples: ['"Artifact name"'] })

export type ArtifactNameSchema = z.infer<typeof ArtifactNameSchema>

export const ArtifactDescriptionSchema = z
  .string()
  .meta({ description: 'Description of the artifact.', examples: ['"Artifact description"'] })

export type ArtifactDescriptionSchema = z.infer<typeof ArtifactDescriptionSchema>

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

export const ArtifactMetaDataSchema = z
  .looseObject({
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    modifiedBy: z.string(),
    modifiedOn: z.iso.datetime({ offset: true }),
    id: ArtifactIdSchema.meta({ description: '' }),
    version: z.string().meta({ description: '' }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    state: ArtifactStateSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    references: z.array(ArtifactReferenceSchema).meta({ description: '' }).exactOptional(),
  })
  .refine((val) => ['group'].every((key) => Object.hasOwn(val, key)))
  .meta({
    description: '',
    examples: [
      {
        groupId: 'My-Group',
        id: 'Procurement-Invoice',
        name: 'Artifact Name',
        description: 'Description of the artifact',
        type: 'AVRO',
        version: 18,
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        modifiedBy: 'user2',
        modifiedOn: '2019-07-19T15:09:00Z',
        globalId: 12984719247,
        contentId: 82736,
        labels: ['label-1', 'label-2'],
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
        references: [
          {
            groupId: 'mygroup',
            artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
            version: 2,
            name: 'foo.bar.Open',
          },
        ],
      },
    ],
  })

export type ArtifactMetaDataSchema = z.infer<typeof ArtifactMetaDataSchema>

export const VersionMetaDataSchema = z
  .object({
    version: z.string(),
    name: z.string().exactOptional(),
    description: z.string().exactOptional(),
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    type: ArtifactTypeSchema.meta({ description: '' }),
    globalId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
    state: ArtifactStateSchema.meta({ description: '' }).exactOptional(),
    id: ArtifactIdSchema.meta({ description: '' }),
    labels: z.array(z.string()).meta({ description: '' }).exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    groupId: GroupIdSchema.meta({ description: '' }).exactOptional(),
    contentId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        groupId: 'My-Group',
        id: 'my-artifact-id',
        version: 1221432,
        type: 'PROTOBUF',
        name: 'Artifact Name',
        description: 'The description of the artifact',
        createdBy: 'user1',
        createdOn: '2019-05-17T12:00:00Z',
        globalId: 183282932983,
        contentId: 12347,
        labels: ['label-1', 'label-2'],
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
        references: [
          {
            groupId: 'mygroup',
            artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
            version: 2,
            name: 'foo.bar.Open',
          },
        ],
      },
    ],
  })

export type VersionMetaDataSchema = z.infer<typeof VersionMetaDataSchema>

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
        error_code: 409,
        message: 'Artifact failed validation',
        causes: [
          { description: 'API is missing a title', context: '/info[title]' },
          {
            description: 'Operation IDs must be unique',
            context: '/paths[/invoices]/put[operationId]',
          },
        ],
      },
    ],
  })

export type RuleViolationErrorSchema = z.infer<typeof RuleViolationErrorSchema>

export const ConfigurationPropertySchema = z
  .object({
    name: z.string(),
    value: z.string(),
    type: z.string().meta({ description: '' }),
    label: z.string().meta({ description: '' }),
    description: z.string().meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        name: 'apicurio.auth.owner-only-authorization',
        value: 'true',
        type: 'boolean',
        label: 'Owner Only Authorization',
        description:
          'When enabled, the registry will allow only the artifact owner (creator) to modify an artifact.',
      },
    ],
  })

export type ConfigurationPropertySchema = z.infer<typeof ConfigurationPropertySchema>

export const UpdateConfigurationPropertySchema = z
  .object({ value: z.string() })
  .meta({ description: '', examples: [{ value: 'true' }] })

export type UpdateConfigurationPropertySchema = z.infer<typeof UpdateConfigurationPropertySchema>

export const LimitsSchema = z
  .object({
    maxTotalSchemasCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxSchemaSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxVersionsPerArtifactCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactPropertiesCount: z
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
    maxArtifactLabelsCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxLabelSizeBytes: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactNameLengthChars: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxArtifactDescriptionLengthChars: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    maxRequestsPerSecondCount: z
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
        maxTotalSchemasCount: -1,
        maxSchemaSizeBytes: -1,
        maxArtifactsCount: -1,
        maxVersionsPerArtifactCount: -1,
        maxArtifactPropertiesCount: -1,
        maxPropertyKeySizeBytes: -1,
        maxPropertyValueSizeBytes: -1,
        maxArtifactLabelsCount: -1,
        maxLabelSizeBytes: -1,
        maxArtifactNameLengthChars: -1,
        maxArtifactDescriptionLengthChars: -1,
        maxRequestsPerSecondCount: -1,
      },
    ],
  })

export type LimitsSchema = z.infer<typeof LimitsSchema>

export const ArtifactOwnerSchema = z
  .object({ owner: z.string().exactOptional() })
  .meta({ description: 'Describes the ownership of an artifact.', examples: [{ owner: 'bwayne' }] })

export type ArtifactOwnerSchema = z.infer<typeof ArtifactOwnerSchema>

export const SearchedGroupSchema = z
  .object({
    id: GroupIdSchema.meta({ description: '' }),
    description: z.string().meta({ description: '' }),
    createdOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    createdBy: z.string().meta({ description: '' }),
    modifiedOn: z.iso.datetime({ offset: true }).meta({ description: '' }),
    modifiedBy: z.string().meta({ description: '' }),
  })
  .meta({
    description: 'Models a single group from the result set returned when searching for groups.',
    examples: [
      {
        id: 'My-Group',
        name: 'Group Name',
        description: 'Description of the group',
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        modifiedBy: 'user1',
        modifiedOn: '2019-03-22T12:51:19Z',
      },
    ],
  })

export type SearchedGroupSchema = z.infer<typeof SearchedGroupSchema>

export const GroupMetaDataSchema = z
  .object({
    id: GroupIdSchema.meta({ description: '' }),
    description: z.string(),
    createdBy: z.string(),
    createdOn: z.iso.datetime({ offset: true }),
    modifiedBy: z.string(),
    modifiedOn: z.iso.datetime({ offset: true }),
    properties: PropertiesSchema.meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        id: 'group-identifier',
        description: 'Description of the group',
        artifactsType: 'AVRO',
        createdBy: 'user1',
        createdOn: '2019-03-22T12:51:19Z',
        modifiedBy: 'user2',
        modifiedOn: '2019-07-19T15:09:00Z',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type GroupMetaDataSchema = z.infer<typeof GroupMetaDataSchema>

export const GroupSearchResultsSchema = z
  .object({
    groups: z
      .array(SearchedGroupSchema)
      .meta({ description: 'The groups returned in the result set.' }),
    count: z
      .int()
      .meta({
        description:
          'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
      }),
  })
  .meta({ description: 'Describes the response received when searching for groups.' })

export type GroupSearchResultsSchema = z.infer<typeof GroupSearchResultsSchema>

export const CreateGroupMetaDataSchema = z
  .object({
    description: z.string().exactOptional(),
    properties: PropertiesSchema.meta({ description: '' }).exactOptional(),
    id: z.string().meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        id: 'group-identifier',
        description: 'The description of the artifact.',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  })

export type CreateGroupMetaDataSchema = z.infer<typeof CreateGroupMetaDataSchema>

export const ArtifactContentSchema = z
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

export type ArtifactContentSchema = z.infer<typeof ArtifactContentSchema>

export const ReferenceTypeSchema = z
  .enum(['OUTBOUND', 'INBOUND'])
  .meta({ description: '', examples: ['"INBOUND"'] })

export type ReferenceTypeSchema = z.infer<typeof ReferenceTypeSchema>

export const NewCommentSchema = z
  .object({ value: z.string() })
  .meta({
    description: '',
    examples: [{ value: 'This is a new comment on an existing artifact version.' }],
  })

export type NewCommentSchema = z.infer<typeof NewCommentSchema>

export const CommentSchema = z
  .object({
    value: z.string().max(1024),
    createdOn: z.iso.datetime({ offset: true }),
    createdBy: z.string().meta({ description: '' }),
    commentId: z.string().meta({ description: '' }),
  })
  .meta({
    description: '',
    examples: [
      {
        commentId: '12345',
        value: 'This is a comment on an artifact version.',
        createdBy: 'bwayne',
        createdOn: '2023-07-01T15:22:01Z',
      },
    ],
  })

export type CommentSchema = z.infer<typeof CommentSchema>
