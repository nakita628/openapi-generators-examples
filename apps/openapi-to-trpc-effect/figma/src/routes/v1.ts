import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  ActivityLogSchema,
  AiUsageDailyRowSchema,
  CommentSchema,
  ComponentSchema,
  ComponentSetSchema,
  CreateTeamRequestSchema,
  DevResourceSchema,
  DeveloperLogSchema,
  DocumentNodeSchema,
  EmojiSchema,
  FolderSchema,
  FrameOffsetRegionSchema,
  FrameOffsetSchema,
  LibraryAnalyticsComponentActionsByAssetSchema,
  LibraryAnalyticsComponentActionsByTeamSchema,
  LibraryAnalyticsComponentUsagesByAssetSchema,
  LibraryAnalyticsComponentUsagesByFileSchema,
  LibraryAnalyticsStyleActionsByAssetSchema,
  LibraryAnalyticsStyleActionsByTeamSchema,
  LibraryAnalyticsStyleUsagesByAssetSchema,
  LibraryAnalyticsStyleUsagesByFileSchema,
  LibraryAnalyticsVariableActionsByAssetSchema,
  LibraryAnalyticsVariableActionsByTeamSchema,
  LibraryAnalyticsVariableUsagesByAssetSchema,
  LibraryAnalyticsVariableUsagesByFileSchema,
  LinkAccessSchema,
  LocalVariableCollectionSchema,
  LocalVariableSchema,
  NodeSchema,
  PaymentInformationSchema,
  ProjectSchema,
  PublishedComponentSchema,
  PublishedComponentSetSchema,
  PublishedStyleSchema,
  PublishedVariableCollectionSchema,
  PublishedVariableSchema,
  ReactionSchema,
  RegionSchema,
  ResponseCursorSchema,
  ResponsePaginationSchema,
  RoleSchema,
  StyleSchema,
  TeamSchema,
  UserSchema,
  VariableChangeSchema,
  VariableCollectionChangeSchema,
  VariableModeChangeSchema,
  VariableModeValueSchema,
  VectorSchema,
  VersionSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1FilesFileKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          version: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(Schema.Number),
          geometry: Schema.optionalKey(Schema.String),
          plugin_data: Schema.optionalKey(Schema.String),
          branch_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the file as it appears in the editor.',
          }),
          role: RoleSchema.annotate({
            description: 'The role of the user making the API request in relation to the file.',
          }),
          lastModified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
          editorType: Schema.Literals(['figma', 'figjam']).annotate({
            description: 'The type of editor associated with this file.',
          }),
          thumbnailUrl: Schema.optionalKey(
            Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
          ),
          version: Schema.String.annotate({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
          document: DocumentNodeSchema,
          components: Schema.Record(Schema.String, ComponentSchema).annotate({
            description: 'A mapping from component IDs to component metadata.',
          }),
          componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
            description: 'A mapping from component set IDs to component set metadata.',
          }),
          schemaVersion: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(0))).annotate(
            { description: 'The version of the file schema that this file uses.' },
          ),
          styles: Schema.Record(Schema.String, StyleSchema).annotate({
            description: 'A mapping from style IDs to style metadata.',
          }),
          linkAccess: Schema.optionalKey(
            Schema.String.annotate({ description: 'The share permission level of the file link.' }),
          ),
          mainFileKey: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The key of the main file for this file. If present, this file is a component or component set.',
            }),
          ),
          branches: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.String.annotate({ description: 'The key of the branch.' }),
                name: Schema.String.annotate({ description: 'The name of the branch.' }),
                thumbnail_url: Schema.String.annotate({
                  description: 'A URL to a thumbnail image of the branch.',
                }),
                last_modified: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The UTC ISO 8601 time at which the branch was last modified.',
                }),
              }),
            ).annotate({ description: 'A list of branches for this file.' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyNodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          ids: Schema.String,
          version: Schema.optionalKey(Schema.String),
          depth: Schema.optionalKey(Schema.Number),
          geometry: Schema.optionalKey(Schema.String),
          plugin_data: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'The name of the file as it appears in the editor.',
          }),
          role: RoleSchema.annotate({
            description: 'The role of the user making the API request in relation to the file.',
          }),
          lastModified: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
          editorType: Schema.Literals(['figma', 'figjam']).annotate({
            description: 'The type of editor associated with this file.',
          }),
          thumbnailUrl: Schema.String.annotate({
            description: 'A URL to a thumbnail image of the file.',
          }),
          version: Schema.String.annotate({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
          nodes: Schema.Record(
            Schema.String,
            Schema.Struct({
              document: NodeSchema,
              components: Schema.Record(Schema.String, ComponentSchema).annotate({
                description: 'A mapping from component IDs to component metadata.',
              }),
              componentSets: Schema.Record(Schema.String, ComponentSetSchema).annotate({
                description: 'A mapping from component set IDs to component set metadata.',
              }),
              schemaVersion: Schema.Number.pipe(
                Schema.withDecodingDefault(Effect.succeed(0)),
              ).annotate({ description: 'The version of the file schema that this file uses.' }),
              styles: Schema.Record(Schema.String, StyleSchema).annotate({
                description: 'A mapping from style IDs to style metadata.',
              }),
            }),
          ).annotate({ description: 'A mapping from node IDs to node metadata.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesFileKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          ids: Schema.String,
          version: Schema.optionalKey(Schema.String),
          scale: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0.01), Schema.isLessThanOrEqualTo(4)),
          ),
          format: Schema.Literals(['jpg', 'png', 'svg', 'pdf']).pipe(
            Schema.withDecodingDefault(Effect.succeed('png')),
          ),
          svg_outline_text: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          svg_include_id: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          svg_include_node_id: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          svg_simplify_stroke: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
          contents_only: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          use_absolute_bounds: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          err: Schema.Null.annotate({
            description: 'For successful requests, this value is always `null`.',
          }),
          images: Schema.Record(
            Schema.String,
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ description: 'A URL to the requested image.' }),
          ).annotate({ description: 'A map from node IDs to URLs of the rendered images.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyImages: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          status: Schema.Literal(200).annotate({ description: 'Status code' }),
          meta: Schema.Struct({
            images: Schema.Record(
              Schema.String,
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'A URL to the requested image fill.',
              }),
            ).annotate({ description: 'A map of image references to URLs of the image fills.' }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({
            name: Schema.String.annotate({ description: 'The name of the file.' }),
            folder_name: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The name of the project containing the file.',
              }),
            ),
            last_touched_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'The UTC ISO 8601 time at which the file content was last modified.',
            }),
            creator: UserSchema.annotate({ description: 'The user who created the file.' }),
            last_touched_by: Schema.optionalKey(
              UserSchema.annotate({ description: 'The user who last modified the file contents.' }),
            ),
            thumbnail_url: Schema.optionalKey(
              Schema.String.annotate({ description: 'A URL to a thumbnail image of the file.' }),
            ),
            editorType: Schema.Literals([
              'figma',
              'figjam',
              'slides',
              'buzz',
              'sites',
              'make',
            ]).annotate({ description: 'The type of editor associated with this file.' }),
            role: Schema.optionalKey(
              RoleSchema.annotate({
                description: 'The role of the user making the API request in relation to the file.',
              }),
            ),
            link_access: Schema.optionalKey(
              LinkAccessSchema.annotate({
                description: 'Access policy for users who have the link to the file.',
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.annotate({ description: 'The URL of the file.' }),
            ),
            version: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
              }),
            ),
          }).annotate({ description: 'The file metadata.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyDuplicate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder to create the duplicated file in.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String.annotate({
            description: 'The key of the newly created standalone file.',
          }),
          name: Schema.String.annotate({ description: 'The name of the duplicated file.' }),
          folder_id: Schema.String.annotate({
            description: 'The ID of the folder containing the duplicated file.',
          }),
          editor_type: Schema.Literals(['figma', 'figjam', 'slides', 'buzz', 'make']).annotate({
            description: 'The type of editor associated with the duplicated file.',
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The UTC ISO 8601 time at which the duplicated file was created.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Teams: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTeamRequestSchema))
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdInvites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          emails: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(99))
            .annotate({ description: 'The email addresses to invite.' }),
          role: Schema.Literals(['viewer', 'editor', 'admin']).annotate({
            description:
              'The role to grant each invited member. Existing roles are never downgraded.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invites: Schema.Array(
            Schema.Struct({
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({ description: 'The normalized email address that was invited.' }),
              role: Schema.Literals(['viewer', 'editor', 'admin']).annotate({
                description:
                  'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
              }),
            }),
          ).annotate({
            description:
              'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          }),
          errors: Schema.Array(
            Schema.Struct({
              email: Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ).annotate({
                description: 'The normalized email address that could not be invited.',
              }),
              error: Schema.String.annotate({
                description: 'A human-readable explanation of the failure.',
              }),
            }),
          ).annotate({
            description:
              'The email addresses that could not be invited. The other addresses in the request are still processed.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdProjects: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ team_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The team's name." }),
          projects: Schema.Array(ProjectSchema).annotate({ description: 'An array of projects.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ project_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The unique identifier of the project.' }),
          name: Schema.String.annotate({ description: 'The name of the project.' }),
          thumbnail_url: Schema.NullOr(Schema.String).annotate({
            description:
              'A URL to a thumbnail image of the project. May be null if the project has no files.',
          }),
          file_count: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The number of files in the project.',
          }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'The UTC ISO 8601 time at which the project was last updated.',
          }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'The UTC ISO 8601 time at which the project was created.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdFiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          project_id: Schema.String,
          branch_data: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: "The project's name." }),
          files: Schema.Array(
            Schema.Struct({
              key: Schema.String.annotate({ description: "The file's key." }),
              name: Schema.String.annotate({ description: "The file's name." }),
              thumbnail_url: Schema.optionalKey(
                Schema.String.annotate({ description: "The file's thumbnail URL." }),
              ),
              last_modified: Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'The UTC ISO 8601 time at which the file was last modified.',
              }),
            }),
          ).annotate({ description: 'An array of files.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          name: Schema.String.annotate({ description: 'The name of the folder.' }),
          sharing_audience_control: Schema.Literals([
            'plan_view',
            'plan_edit',
            'invite_only',
            'workspace_view',
            'workspace_edit',
          ]).annotate({
            description:
              'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = FolderSchema
          const M1 = Schema.Struct({
            sharing_audience_control: Schema.Literals([
              'plan_view',
              'plan_edit',
              'invite_only',
              'workspace_view',
              'workspace_edit',
            ]).annotate({ description: 'The audience that can access the folder.' }),
            created_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ description: 'The time at which the folder was created.' }),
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isLessThanOrEqualTo(50))),
          before: Schema.optionalKey(Schema.Number),
          after: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          versions: Schema.Array(VersionSchema).annotate({ description: 'An array of versions.' }),
          pagination: ResponsePaginationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, as_md: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          comments: Schema.Array(CommentSchema).annotate({ description: 'An array of comments.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          message: Schema.String.annotate({
            description: 'The text contents of the comment to post.',
          }),
          comment_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
            }),
          ),
          client_meta: Schema.optionalKey(
            Schema.Union([
              VectorSchema,
              FrameOffsetSchema,
              RegionSchema,
              FrameOffsetRegionSchema,
            ]).annotate({ description: 'The position where to place the comment.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CommentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          comment_id: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reactions: Schema.Array(ReactionSchema).annotate({
            description: 'An array of reactions.',
          }),
          pagination: ResponsePaginationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String, emoji: EmojiSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, comment_id: Schema.String, emoji: EmojiSchema }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = UserSchema
          const M1 = Schema.Struct({
            email: Schema.String.annotate({
              description:
                "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
            }),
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
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          page_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          after: Schema.optionalKey(Schema.Number),
          before: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            components: Schema.Array(PublishedComponentSchema),
            cursor: Schema.optionalKey(ResponseCursorSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponents: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({ components: Schema.Array(PublishedComponentSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentsKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: PublishedComponentSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponentSets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          page_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          after: Schema.optionalKey(Schema.Number),
          before: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            component_sets: Schema.Array(PublishedComponentSetSchema),
            cursor: Schema.optionalKey(ResponseCursorSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponentSets: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({ component_sets: Schema.Array(PublishedComponentSetSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentSetsKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: PublishedComponentSetSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdStyles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          team_id: Schema.String,
          page_size: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(30))),
          after: Schema.optionalKey(Schema.Number),
          before: Schema.optionalKey(Schema.Number),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            styles: Schema.Array(PublishedStyleSchema),
            cursor: Schema.optionalKey(ResponseCursorSchema),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyStyles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({ styles: Schema.Array(PublishedStyleSchema) }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StylesKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The status of the request.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: PublishedStyleSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ActivityLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.optionalKey(Schema.String),
          start_time: Schema.optionalKey(Schema.Number),
          end_time: Schema.optionalKey(Schema.Number),
          limit: Schema.optionalKey(Schema.Number),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('asc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Literal(200).annotate({ description: 'The response status code.' }),
          ),
          error: Schema.optionalKey(
            Schema.Literal(false).annotate({
              description: 'For successful requests, this value is always `false`.',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({
              activity_logs: Schema.optionalKey(
                Schema.Array(ActivityLogSchema).annotate({
                  description:
                    'An array of activity logs sorted by timestamp in ascending order by default.',
                }),
              ),
              cursor: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Encodes the last event (the most recent event)',
                }),
              ),
              next_page: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether there is a next page of events' }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeveloperLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token_type: Schema.optionalKey(
            Schema.Literals(['plan_access_token', 'developer_token', 'oauth_token']).annotate({
              description: 'Filter by the type of token used for authentication.',
            }),
          ),
          token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter by token value(s). Multiple values can be separated by commas.',
            }),
          ),
          token_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by token name prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          user_email: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by user email prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          ip_address: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter by IP address prefix(es). Multiple values can be separated by commas.',
            }),
          ),
          event_source: Schema.optionalKey(
            Schema.Literals(['rest_api', 'mcp_server']).annotate({
              description: 'Filter by event source.',
            }),
          ),
          date_range: Schema.Literals(['last_24h', 'last_7d', 'last_30d'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('last_30d')))
            .annotate({ description: 'Filter by date range.' }),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(25)))
            .annotate({ description: 'Maximum number of entries to return.' }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A cursor returned from a previous request, used for pagination.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            items: Schema.Array(DeveloperLogSchema).annotate({
              description:
                'An array of developer log entries sorted by timestamp in descending order.',
            }),
            cursor: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
              }),
            ),
            has_more: Schema.Boolean.annotate({
              description: 'Whether there are more results available after this page.',
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageDaily: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.String,
          user_email: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(1000))),
          cursor: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Array(AiUsageDailyRowSchema).annotate({
            description:
              'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          }),
          next_cursor: Schema.String.annotate({
            description:
              'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
          }),
          has_next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of results to fetch.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          plugin_payment_token: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          community_file_id: Schema.optionalKey(Schema.String),
          plugin_id: Schema.optionalKey(Schema.String),
          widget_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: PaymentInformationSchema,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesLocal: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            variables: Schema.Record(Schema.String, LocalVariableSchema).annotate({
              description: 'A map of variable ids to variables',
            }),
            variableCollections: Schema.Record(
              Schema.String,
              LocalVariableCollectionSchema,
            ).annotate({ description: 'A map of variable collection ids to variable collections' }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesPublished: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file_key: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            variables: Schema.Record(Schema.String, PublishedVariableSchema).annotate({
              description: 'A map of variable ids to variables',
            }),
            variableCollections: Schema.Record(
              Schema.String,
              PublishedVariableCollectionSchema,
            ).annotate({ description: 'A map of variable collection ids to variable collections' }),
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyVariables: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          variableCollections: Schema.optionalKey(
            Schema.Array(VariableCollectionChangeSchema).annotate({
              description: 'For creating, updating, and deleting variable collections.',
            }),
          ),
          variableModes: Schema.optionalKey(
            Schema.Array(VariableModeChangeSchema).annotate({
              description:
                'For creating, updating, and deleting modes within variable collections.',
            }),
          ),
          variables: Schema.optionalKey(
            Schema.Array(VariableChangeSchema).annotate({
              description: 'For creating, updating, and deleting variables.',
            }),
          ),
          variableModeValues: Schema.optionalKey(
            Schema.Array(VariableModeValueSchema).annotate({
              description: 'For setting a specific value, given a variable and a mode.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.Literal(200).annotate({ description: 'The response status code.' }),
          error: Schema.Literal(false).annotate({
            description: 'For successful requests, this value is always `false`.',
          }),
          meta: Schema.Struct({
            tempIdToRealId: Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'A map of temporary ids in the request to the real ids of the newly created objects',
            }),
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyDevResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, node_ids: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dev_resources: Schema.Array(DevResourceSchema).annotate({
            description: 'An array of dev resources.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DevResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dev_resources: Schema.Array(
            Schema.Struct({
              id: Schema.String.annotate({ description: 'Unique identifier of the dev resource' }),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the dev resource.' }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({ description: 'The URL of the dev resource.' }),
              ),
            }),
          ).annotate({ description: 'An array of dev resources.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            links_updated: Schema.optionalKey(
              Schema.Array(DevResourceSchema).annotate({
                description: 'An array of links updated.',
              }),
            ),
            errors: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  id: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The id of the dev resource.' }),
                  ),
                  error: Schema.String.annotate({ description: 'The error message.' }),
                }),
              ).annotate({ description: 'An array of errors.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevResources: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dev_resources: Schema.Array(
            Schema.Struct({
              name: Schema.String.annotate({ description: 'The name of the dev resource.' }),
              url: Schema.String.annotate({ description: 'The URL of the dev resource.' }),
              file_key: Schema.String.annotate({
                description: 'The file key where the dev resource belongs.',
              }),
              node_id: Schema.String.annotate({
                description: 'The target node to attach the dev resource to.',
              }),
            }),
          ).annotate({ description: 'An array of dev resources.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          links_created: Schema.Array(DevResourceSchema).annotate({
            description: 'An array of links created.',
          }),
          errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                file_key: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'The file key.' }),
                ),
                node_id: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({ description: 'The node id.' }),
                ),
                error: Schema.String.annotate({ description: 'The error message.' }),
              }),
            ).annotate({ description: 'An array of errors.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyDevResourcesDevResourceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ file_key: Schema.String, dev_resource_id: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['component', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsComponentActionsByAssetSchema),
            Schema.Array(LibraryAnalyticsComponentActionsByTeamSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['component', 'file']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsComponentUsagesByAssetSchema),
            Schema.Array(LibraryAnalyticsComponentUsagesByFileSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['style', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsStyleActionsByAssetSchema),
            Schema.Array(LibraryAnalyticsStyleActionsByTeamSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['style', 'file']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsStyleUsagesByAssetSchema),
            Schema.Array(LibraryAnalyticsStyleUsagesByFileSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['variable', 'team']),
          start_date: Schema.optionalKey(Schema.String),
          end_date: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsVariableActionsByAssetSchema),
            Schema.Array(LibraryAnalyticsVariableActionsByTeamSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableUsages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_key: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['variable', 'file']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rows: Schema.Union([
            Schema.Array(LibraryAnalyticsVariableUsagesByAssetSchema),
            Schema.Array(LibraryAnalyticsVariableUsagesByFileSchema),
          ]).annotate({ description: 'An array of analytics data.' }),
          next_page: Schema.Boolean.annotate({
            description: 'Whether there is a next page of data that can be fetched.',
          }),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Oembed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.String,
          maxwidth: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(800)),
          ),
          maxheight: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(450)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          version: Schema.String.annotate({
            description: 'The oEmbed specification version. Always "1.0".',
          }),
          type: Schema.String.annotate({ description: 'The oEmbed response type. Always "rich".' }),
          title: Schema.String.annotate({
            description: 'The title of the Figma file or published Make site.',
          }),
          key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The key of the Figma file. Not present for published Makes',
            }),
          ),
          url: Schema.String.annotate({ description: 'The canonical URL of the resource.' }),
          provider_name: Schema.String.annotate({
            description: 'The name of the content provider. Always "Figma" or "Make".',
          }),
          provider_url: Schema.String.annotate({
            description:
              'The URL of the content provider\'s website. Always "https://www.figma.com".',
          }),
          cache_age: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
          }),
          width: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Width of the embed in pixels.',
          }),
          height: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Height of the embed in pixels.',
          }),
          html: Schema.String.annotate({
            description:
              'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
          }),
          is_published_site: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Only present and "true" when the resource is a published Make.',
            }),
          ),
          folder_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the folder containing the file, if the file resides in a folder.',
            }),
          ),
          thumbnail_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL of a thumbnail image for the file.' }),
          ),
          thumbnail_width: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Width of the thumbnail image in pixels.',
            }),
          ),
          thumbnail_height: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Height of the thumbnail image in pixels.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
