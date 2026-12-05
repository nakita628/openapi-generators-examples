import * as v from 'valibot'

export const PropertiesSchema = v.pipe(
  v.record(v.string(), v.string()),
  v.description('User-defined name-value pairs. Name and value must be strings.'),
)

export type PropertiesSchema = v.InferOutput<typeof PropertiesSchema>

export const EditableMetaDataSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      labels: v.pipe(v.array(v.string()), v.description('')),
      properties: v.pipe(PropertiesSchema, v.description('')),
    }),
  ),
  v.description(''),
  v.metadata({
    examples: [
      {
        name: 'Artifact Name',
        description: 'The description of the artifact.',
        labels: ['regional', 'global'],
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  }),
)

export type EditableMetaDataSchema = v.InferOutput<typeof EditableMetaDataSchema>

export const RuleTypeSchema = v.pipe(
  v.picklist(['VALIDITY', 'COMPATIBILITY', 'INTEGRITY', 'GOVERNANCE']),
  v.description(''),
  v.metadata({ examples: ['VALIDITY'] }),
)

export type RuleTypeSchema = v.InferOutput<typeof RuleTypeSchema>

export const RuleSchema = v.pipe(
  v.object({ config: v.string(), type: v.optional(RuleTypeSchema) }),
  v.description(''),
  v.metadata({ examples: [{ type: 'VALIDITY', config: 'FULL' }] }),
)

export type RuleSchema = v.InferOutput<typeof RuleSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('The short error message.')),
      error_code: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The server-side error code.'),
      ),
      detail: v.pipe(
        v.string(),
        v.description(
          'Full details about the error.  This might contain a server stack trace, for example.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The error name - typically the classname of the exception thrown by the server.',
        ),
      ),
    }),
  ),
  v.description(
    'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  ),
  v.metadata({ examples: [{ error_code: 500, message: 'An error occurred somewhere.' }] }),
)

export type ErrorSchema = v.InferOutput<typeof ErrorSchema>

export const AuthErrorSchema = v.pipe(
  v.object({
    detail: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A human-readable explanation specific to this occurrence of the problem. Typically includes the exception class name and message.',
        ),
        v.metadata({ examples: ['UnauthorizedException: User is not authenticated.'] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('A short, human-readable summary of the problem type.'),
      v.metadata({ examples: ['User is not authenticated.'] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The HTTP status code (401 for Unauthorized, 403 for Forbidden).'),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the error, typically the server exception class name.'),
        v.metadata({ examples: ['UnauthorizedException'] }),
      ),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('A URI reference [RFC3986] that identifies the problem type (optional).'),
      ),
    ),
    instance: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A URI reference that identifies the specific occurrence of the problem (optional).',
        ),
      ),
    ),
  }),
  v.description(
    'Error response returned when authentication fails (401) or authorization is denied (403).',
  ),
  v.metadata({
    examples: [
      {
        detail: 'UnauthorizedException: User is not authenticated.',
        title: 'User is not authenticated.',
        status: 401,
        name: 'UnauthorizedException',
      },
    ],
  }),
)

export type AuthErrorSchema = v.InferOutput<typeof AuthErrorSchema>

export const ArtifactTypeSchema = v.pipe(
  v.string(),
  v.description(''),
  v.metadata({ examples: ['AVRO'] }),
)

export type ArtifactTypeSchema = v.InferOutput<typeof ArtifactTypeSchema>

export const ArtifactTypeInfoSchema = v.pipe(
  v.partial(v.object({ name: v.string() })),
  v.description(''),
  v.metadata({ examples: [{ name: 'AVRO' }] }),
)

export type ArtifactTypeInfoSchema = v.InferOutput<typeof ArtifactTypeInfoSchema>

export const ArtifactStateSchema = v.pipe(
  v.picklist(['ENABLED', 'DISABLED', 'DEPRECATED']),
  v.description(
    'Describes the state of an artifact or artifact version.  The following states\nare possible:\n\n* ENABLED\n* DISABLED\n* DEPRECATED\n',
  ),
)

export type ArtifactStateSchema = v.InferOutput<typeof ArtifactStateSchema>

export const UpdateStateSchema = v.pipe(
  v.object({ state: ArtifactStateSchema }),
  v.description(''),
  v.metadata({ examples: [{ state: 'DISABLED' }] }),
)

export type UpdateStateSchema = v.InferOutput<typeof UpdateStateSchema>

export const ArtifactIdSchema = v.pipe(
  v.string(),
  v.description('The ID of a single artifact.'),
  v.metadata({ examples: ['"example-artifact"'] }),
)

export type ArtifactIdSchema = v.InferOutput<typeof ArtifactIdSchema>

export const GroupIdSchema = v.pipe(
  v.string(),
  v.description('An ID of a single artifact group.'),
  v.metadata({ examples: ['"my-group"'] }),
)

export type GroupIdSchema = v.InferOutput<typeof GroupIdSchema>

export const SearchedArtifactSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(ArtifactIdSchema, v.description('')),
      name: v.optional(v.pipe(v.string(), v.description(''))),
      description: v.optional(v.pipe(v.string(), v.description(''))),
      createdOn: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(''),
      ),
      createdBy: v.pipe(v.string(), v.description('')),
      type: v.pipe(ArtifactTypeSchema, v.description('')),
      labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
      state: v.pipe(ArtifactStateSchema, v.description('')),
      modifiedOn: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(''),
        ),
      ),
      modifiedBy: v.optional(v.pipe(v.string(), v.description(''))),
      groupId: v.optional(v.pipe(GroupIdSchema, v.description(''))),
    }),
    v.check((input) => ['group'].every((key) => Object.hasOwn(input, key))),
  ),
  v.description(
    'Models a single artifact from the result set returned when searching for artifacts.',
  ),
  v.metadata({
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
  }),
)

export type SearchedArtifactSchema = v.InferOutput<typeof SearchedArtifactSchema>

export const ArtifactSearchResultsSchema = v.pipe(
  v.object({
    artifacts: v.pipe(
      v.array(SearchedArtifactSchema),
      v.description('The artifacts returned in the result set.'),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of artifacts that matched the query that produced the result set (may be \nmore than the number of artifacts in the result set).',
      ),
    ),
  }),
  v.description('Describes the response received when searching for artifacts.'),
)

export type ArtifactSearchResultsSchema = v.InferOutput<typeof ArtifactSearchResultsSchema>

export const SortOrderSchema = v.pipe(v.picklist(['asc', 'desc']), v.description(''))

export type SortOrderSchema = v.InferOutput<typeof SortOrderSchema>

export const ArtifactReferenceSchema = v.pipe(
  v.object({
    groupId: v.string(),
    artifactId: v.string(),
    version: v.optional(v.string()),
    name: v.string(),
  }),
  v.description(
    'A reference to a different artifact. Typically used with artifact types that can have dependencies like Protobuf.',
  ),
  v.metadata({
    examples: [
      {
        groupId: 'mygroup',
        artifactId: '13842090-2ce3-11ec-8d3d-0242ac130003',
        version: '2',
        name: 'foo.bar.Open',
      },
    ],
  }),
)

export type ArtifactReferenceSchema = v.InferOutput<typeof ArtifactReferenceSchema>

export const SearchedVersionSchema = v.pipe(
  v.object({
    name: v.optional(v.pipe(v.string(), v.description(''))),
    description: v.optional(v.pipe(v.string(), v.description(''))),
    createdOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
    ),
    createdBy: v.pipe(v.string(), v.description('')),
    type: v.pipe(ArtifactTypeSchema, v.description('')),
    labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
    state: v.pipe(ArtifactStateSchema, v.description('')),
    globalId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
    ),
    version: v.pipe(v.string(), v.description('')),
    properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
    contentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
    ),
    references: v.pipe(v.array(ArtifactReferenceSchema), v.description('')),
  }),
  v.description(
    'Models a single artifact from the result set returned when searching for artifacts.',
  ),
  v.metadata({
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
  }),
)

export type SearchedVersionSchema = v.InferOutput<typeof SearchedVersionSchema>

export const VersionSearchResultsSchema = v.pipe(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of versions that matched the query (may be more than the number of versions\nreturned in the result set).',
      ),
    ),
    versions: v.pipe(
      v.array(SearchedVersionSchema),
      v.description('The collection of artifact versions returned in the result set.'),
    ),
  }),
  v.description('Describes the response received when searching for artifacts.'),
)

export type VersionSearchResultsSchema = v.InferOutput<typeof VersionSearchResultsSchema>

export const RuleViolationCauseSchema = v.pipe(
  v.partial(v.object({ description: v.string(), context: v.string() })),
  v.description(''),
  v.metadata({
    examples: [
      {
        description: 'External documentation URL is not valid (it must be formatted as a URL).',
        context: '/info/externalDocs[url]',
      },
    ],
  }),
)

export type RuleViolationCauseSchema = v.InferOutput<typeof RuleViolationCauseSchema>

export const VersionSchema = v.pipe(
  v.string(),
  v.description(
    'A single version of an artifact.  Can be provided by the client when creating a new version,\nor it can be server-generated.  The value can be any string unique to the artifact, but it is\nrecommended to use a simple integer or a semver value.',
  ),
  v.metadata({ examples: ['"3.1.6"'] }),
)

export type VersionSchema = v.InferOutput<typeof VersionSchema>

export const IfExistsSchema = v.pipe(
  v.picklist(['FAIL', 'UPDATE', 'RETURN', 'RETURN_OR_UPDATE']),
  v.description(''),
)

export type IfExistsSchema = v.InferOutput<typeof IfExistsSchema>

export const SortBySchema = v.pipe(v.picklist(['name', 'createdOn']), v.description(''))

export type SortBySchema = v.InferOutput<typeof SortBySchema>

export const SystemInfoSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      description: v.string(),
      version: v.string(),
      builtOn: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  v.description(''),
  v.metadata({
    examples: [
      {
        name: 'Apicurio Registry (SQL)',
        description: 'The Apicurio Registry application.',
        version: '2.0.0.Final',
        builtOn: '2021-03-19T12:55:00Z',
      },
    ],
  }),
)

export type SystemInfoSchema = v.InferOutput<typeof SystemInfoSchema>

export const FileContentSchema = v.file()

export type FileContentSchema = v.InferOutput<typeof FileContentSchema>

export const RoleTypeSchema = v.pipe(
  v.picklist(['READ_ONLY', 'DEVELOPER', 'ADMIN']),
  v.description(''),
)

export type RoleTypeSchema = v.InferOutput<typeof RoleTypeSchema>

export const RoleMappingSchema = v.pipe(
  v.object({
    principalId: v.pipe(v.string(), v.description('')),
    role: v.pipe(RoleTypeSchema, v.description('')),
    principalName: v.optional(
      v.pipe(v.string(), v.description('A friendly name for the principal.')),
    ),
  }),
  v.description('The mapping between a user/principal and their role.'),
  v.metadata({
    examples: [
      {
        principalId: 'svc_account_84874587_123484',
        principalName: 'famartin-svc-account',
        role: 'READ_ONLY',
      },
    ],
  }),
)

export type RoleMappingSchema = v.InferOutput<typeof RoleMappingSchema>

export const UpdateRoleSchema = v.pipe(
  v.object({ role: RoleTypeSchema }),
  v.description(''),
  v.metadata({ examples: [{ role: 'READ_ONLY' }] }),
)

export type UpdateRoleSchema = v.InferOutput<typeof UpdateRoleSchema>

export const UserInfoSchema = v.pipe(
  v.partial(
    v.object({
      username: v.string(),
      displayName: v.string(),
      admin: v.boolean(),
      developer: v.boolean(),
      viewer: v.boolean(),
    }),
  ),
  v.description('Information about a single user.'),
  v.metadata({
    examples: [
      {
        username: 'dprince',
        displayName: 'Diana Prince',
        admin: true,
        developer: false,
        viewer: false,
      },
    ],
  }),
)

export type UserInfoSchema = v.InferOutput<typeof UserInfoSchema>

export const EncodedArtifactNameSchema = v.pipe(
  v.string(),
  v.description('Base64 encoded name of the artifact.'),
  v.metadata({ examples: ['"QXJ0aWZhY3QgbmFtZQo="'] }),
)

export type EncodedArtifactNameSchema = v.InferOutput<typeof EncodedArtifactNameSchema>

export const EncodedArtifactDescriptionSchema = v.pipe(
  v.string(),
  v.description('Base64 encoded description of the artifact.'),
  v.metadata({ examples: ['"QXJ0aWZhY3QgZGVzY3JpcHRpb24K"'] }),
)

export type EncodedArtifactDescriptionSchema = v.InferOutput<
  typeof EncodedArtifactDescriptionSchema
>

export const ArtifactNameSchema = v.pipe(
  v.string(),
  v.description('Name of the artifact.'),
  v.metadata({ examples: ['"Artifact name"'] }),
)

export type ArtifactNameSchema = v.InferOutput<typeof ArtifactNameSchema>

export const ArtifactDescriptionSchema = v.pipe(
  v.string(),
  v.description('Description of the artifact.'),
  v.metadata({ examples: ['"Artifact description"'] }),
)

export type ArtifactDescriptionSchema = v.InferOutput<typeof ArtifactDescriptionSchema>

export const DownloadRefSchema = v.pipe(
  v.object({ downloadId: v.string(), href: v.optional(v.string()) }),
  v.description('Models a download "link".  Useful for browser use-cases.'),
  v.metadata({
    examples: [
      {
        downloadId: '247-4987490-297845',
        href: 'https://54321.registry.examples.org/apis/registry/v2/downloads/247-4987490-297845',
      },
    ],
  }),
)

export type DownloadRefSchema = v.InferOutput<typeof DownloadRefSchema>

export const ArtifactMetaDataSchema = v.pipe(
  v.pipe(
    v.looseObject({
      name: v.optional(v.string()),
      description: v.optional(v.string()),
      createdBy: v.string(),
      createdOn: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      modifiedBy: v.string(),
      modifiedOn: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      id: v.pipe(ArtifactIdSchema, v.description('')),
      version: v.pipe(v.string(), v.description('')),
      type: v.pipe(ArtifactTypeSchema, v.description('')),
      globalId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
      ),
      state: v.pipe(ArtifactStateSchema, v.description('')),
      labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
      properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
      groupId: v.optional(v.pipe(GroupIdSchema, v.description(''))),
      contentId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(''),
      ),
      references: v.optional(v.pipe(v.array(ArtifactReferenceSchema), v.description(''))),
    }),
    v.check((input) => ['group'].every((key) => Object.hasOwn(input, key))),
  ),
  v.description(''),
  v.metadata({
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
  }),
)

export type ArtifactMetaDataSchema = v.InferOutput<typeof ArtifactMetaDataSchema>

export const VersionMetaDataSchema = v.pipe(
  v.object({
    version: v.string(),
    name: v.optional(v.string()),
    description: v.optional(v.string()),
    createdBy: v.string(),
    createdOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    type: v.pipe(ArtifactTypeSchema, v.description('')),
    globalId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
    ),
    state: v.optional(v.pipe(ArtifactStateSchema, v.description(''))),
    id: v.pipe(ArtifactIdSchema, v.description('')),
    labels: v.optional(v.pipe(v.array(v.string()), v.description(''))),
    properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
    groupId: v.optional(v.pipe(GroupIdSchema, v.description(''))),
    contentId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(''),
    ),
  }),
  v.description(''),
  v.metadata({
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
  }),
)

export type VersionMetaDataSchema = v.InferOutput<typeof VersionMetaDataSchema>

export const RuleViolationErrorSchema = v.pipe(
  v.intersect([
    v.object({
      causes: v.pipe(
        v.array(RuleViolationCauseSchema),
        v.description('List of rule violation causes.'),
      ),
    }),
    ErrorSchema,
  ]),
  v.description(
    'All error responses, whether `4xx` or `5xx` will include one of these as the response\nbody.',
  ),
  v.metadata({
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
  }),
)

export type RuleViolationErrorSchema = v.InferOutput<typeof RuleViolationErrorSchema>

export const ConfigurationPropertySchema = v.pipe(
  v.object({
    name: v.string(),
    value: v.string(),
    type: v.pipe(v.string(), v.description('')),
    label: v.pipe(v.string(), v.description('')),
    description: v.pipe(v.string(), v.description('')),
  }),
  v.description(''),
  v.metadata({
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
  }),
)

export type ConfigurationPropertySchema = v.InferOutput<typeof ConfigurationPropertySchema>

export const UpdateConfigurationPropertySchema = v.pipe(
  v.object({ value: v.string() }),
  v.description(''),
  v.metadata({ examples: [{ value: 'true' }] }),
)

export type UpdateConfigurationPropertySchema = v.InferOutput<
  typeof UpdateConfigurationPropertySchema
>

export const LimitsSchema = v.pipe(
  v.partial(
    v.object({
      maxTotalSchemasCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxSchemaSizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxArtifactsCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxVersionsPerArtifactCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxArtifactPropertiesCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxPropertyKeySizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxPropertyValueSizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxArtifactLabelsCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxLabelSizeBytes: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxArtifactNameLengthChars: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxArtifactDescriptionLengthChars: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      maxRequestsPerSecondCount: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description(
    'List of limitations on used resources, that are applied on the current instance of Registry.\nKeys represent the resource type and are suffixed by the corresponding unit.\nValues are integers. Only non-negative values are allowed, with the exception of -1, which means that the limit is not applied.',
  ),
  v.metadata({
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
  }),
)

export type LimitsSchema = v.InferOutput<typeof LimitsSchema>

export const ArtifactOwnerSchema = v.pipe(
  v.partial(v.object({ owner: v.string() })),
  v.description('Describes the ownership of an artifact.'),
  v.metadata({ examples: [{ owner: 'bwayne' }] }),
)

export type ArtifactOwnerSchema = v.InferOutput<typeof ArtifactOwnerSchema>

export const SearchedGroupSchema = v.pipe(
  v.object({
    id: v.pipe(GroupIdSchema, v.description('')),
    description: v.pipe(v.string(), v.description('')),
    createdOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
    ),
    createdBy: v.pipe(v.string(), v.description('')),
    modifiedOn: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(''),
    ),
    modifiedBy: v.pipe(v.string(), v.description('')),
  }),
  v.description('Models a single group from the result set returned when searching for groups.'),
  v.metadata({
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
  }),
)

export type SearchedGroupSchema = v.InferOutput<typeof SearchedGroupSchema>

export const GroupMetaDataSchema = v.pipe(
  v.object({
    id: v.pipe(GroupIdSchema, v.description('')),
    description: v.string(),
    createdBy: v.string(),
    createdOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modifiedBy: v.string(),
    modifiedOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    properties: v.pipe(PropertiesSchema, v.description('')),
  }),
  v.description(''),
  v.metadata({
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
  }),
)

export type GroupMetaDataSchema = v.InferOutput<typeof GroupMetaDataSchema>

export const GroupSearchResultsSchema = v.pipe(
  v.object({
    groups: v.pipe(
      v.array(SearchedGroupSchema),
      v.description('The groups returned in the result set.'),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The total number of groups that matched the query that produced the result set (may be \nmore than the number of groups in the result set).',
      ),
    ),
  }),
  v.description('Describes the response received when searching for groups.'),
)

export type GroupSearchResultsSchema = v.InferOutput<typeof GroupSearchResultsSchema>

export const CreateGroupMetaDataSchema = v.pipe(
  v.object({
    description: v.optional(v.string()),
    properties: v.optional(v.pipe(PropertiesSchema, v.description(''))),
    id: v.pipe(v.string(), v.description('')),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        id: 'group-identifier',
        description: 'The description of the artifact.',
        properties: { 'custom-1': 'foo', 'custom-2': 'bar' },
      },
    ],
  }),
)

export type CreateGroupMetaDataSchema = v.InferOutput<typeof CreateGroupMetaDataSchema>

export const ArtifactContentSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description(
        'Raw content of the artifact or a valid (and accessible) URL where the content can be found.',
      ),
      v.metadata({ examples: [''] }),
    ),
    references: v.pipe(
      v.array(ArtifactReferenceSchema),
      v.description('Collection of references to other artifacts.'),
    ),
  }),
  v.description(''),
)

export type ArtifactContentSchema = v.InferOutput<typeof ArtifactContentSchema>

export const ReferenceTypeSchema = v.pipe(
  v.picklist(['OUTBOUND', 'INBOUND']),
  v.description(''),
  v.metadata({ examples: ['"INBOUND"'] }),
)

export type ReferenceTypeSchema = v.InferOutput<typeof ReferenceTypeSchema>

export const NewCommentSchema = v.pipe(
  v.object({ value: v.string() }),
  v.description(''),
  v.metadata({ examples: [{ value: 'This is a new comment on an existing artifact version.' }] }),
)

export type NewCommentSchema = v.InferOutput<typeof NewCommentSchema>

export const CommentSchema = v.pipe(
  v.object({
    value: v.pipe(v.string(), v.maxCodePoints(1024)),
    createdOn: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    createdBy: v.pipe(v.string(), v.description('')),
    commentId: v.pipe(v.string(), v.description('')),
  }),
  v.description(''),
  v.metadata({
    examples: [
      {
        commentId: '12345',
        value: 'This is a comment on an artifact version.',
        createdBy: 'bwayne',
        createdOn: '2023-07-01T15:22:01Z',
      },
    ],
  }),
)

export type CommentSchema = v.InferOutput<typeof CommentSchema>
