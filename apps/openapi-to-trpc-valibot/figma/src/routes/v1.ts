import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        file_key: v.string(),
        version: v.optional(v.string()),
        ids: v.optional(v.string()),
        depth: v.optional(v.number()),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
        branch_data: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the file as it appears in the editor.'),
        ),
        role: v.pipe(
          RoleSchema,
          v.description('The role of the user making the API request in relation to the file.'),
        ),
        lastModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the file was last modified.'),
        ),
        editorType: v.pipe(
          v.picklist(['figma', 'figjam']),
          v.description('The type of editor associated with this file.'),
        ),
        thumbnailUrl: v.optional(
          v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
        ),
        version: v.pipe(
          v.string(),
          v.description(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        ),
        document: DocumentNodeSchema,
        components: v.pipe(
          v.record(v.string(), ComponentSchema),
          v.description('A mapping from component IDs to component metadata.'),
        ),
        componentSets: v.pipe(
          v.record(v.string(), ComponentSetSchema),
          v.description('A mapping from component set IDs to component set metadata.'),
        ),
        schemaVersion: v.pipe(
          v.optional(v.number(), 0),
          v.description('The version of the file schema that this file uses.'),
        ),
        styles: v.pipe(
          v.record(v.string(), StyleSchema),
          v.description('A mapping from style IDs to style metadata.'),
        ),
        linkAccess: v.optional(
          v.pipe(v.string(), v.description('The share permission level of the file link.')),
        ),
        mainFileKey: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the main file for this file. If present, this file is a component or component set.',
            ),
          ),
        ),
        branches: v.optional(
          v.pipe(
            v.array(
              v.object({
                key: v.pipe(v.string(), v.description('The key of the branch.')),
                name: v.pipe(v.string(), v.description('The name of the branch.')),
                thumbnail_url: v.pipe(
                  v.string(),
                  v.description('A URL to a thumbnail image of the branch.'),
                ),
                last_modified: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                  v.description('The UTC ISO 8601 time at which the branch was last modified.'),
                ),
              }),
            ),
            v.description('A list of branches for this file.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyNodes: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        ids: v.string(),
        version: v.optional(v.string()),
        depth: v.optional(v.number()),
        geometry: v.optional(v.string()),
        plugin_data: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the file as it appears in the editor.'),
        ),
        role: v.pipe(
          RoleSchema,
          v.description('The role of the user making the API request in relation to the file.'),
        ),
        lastModified: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the file was last modified.'),
        ),
        editorType: v.pipe(
          v.picklist(['figma', 'figjam']),
          v.description('The type of editor associated with this file.'),
        ),
        thumbnailUrl: v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
        version: v.pipe(
          v.string(),
          v.description(
            'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          ),
        ),
        nodes: v.pipe(
          v.record(
            v.string(),
            v.object({
              document: NodeSchema,
              components: v.pipe(
                v.record(v.string(), ComponentSchema),
                v.description('A mapping from component IDs to component metadata.'),
              ),
              componentSets: v.pipe(
                v.record(v.string(), ComponentSetSchema),
                v.description('A mapping from component set IDs to component set metadata.'),
              ),
              schemaVersion: v.pipe(
                v.optional(v.number(), 0),
                v.description('The version of the file schema that this file uses.'),
              ),
              styles: v.pipe(
                v.record(v.string(), StyleSchema),
                v.description('A mapping from style IDs to style metadata.'),
              ),
            }),
          ),
          v.description('A mapping from node IDs to node metadata.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesFileKey: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        ids: v.string(),
        version: v.optional(v.string()),
        scale: v.optional(v.pipe(v.number(), v.minValue(0.01), v.maxValue(4))),
        format: v.optional(v.picklist(['jpg', 'png', 'svg', 'pdf']), 'png'),
        svg_outline_text: v.optional(v.boolean(), true),
        svg_include_id: v.optional(v.boolean(), false),
        svg_include_node_id: v.optional(v.boolean(), false),
        svg_simplify_stroke: v.optional(v.boolean(), true),
        contents_only: v.optional(v.boolean(), true),
        use_absolute_bounds: v.optional(v.boolean(), false),
      }),
    )
    .output(
      v.object({
        err: v.pipe(
          v.null(),
          v.description('For successful requests, this value is always `null`.'),
        ),
        images: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.nullable(v.pipe(v.string(), v.url())),
              v.description('A URL to the requested image.'),
            ),
          ),
          v.description('A map from node IDs to URLs of the rendered images.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyImages: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        status: v.pipe(v.literal(200), v.description('Status code')),
        meta: v.object({
          images: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('A URL to the requested image fill.'),
              ),
            ),
            v.description('A map of image references to URLs of the image fills.'),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyMeta: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        file: v.pipe(
          v.object({
            name: v.pipe(v.string(), v.description('The name of the file.')),
            folder_name: v.optional(
              v.pipe(v.string(), v.description('The name of the project containing the file.')),
            ),
            last_touched_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The UTC ISO 8601 time at which the file content was last modified.'),
            ),
            creator: v.pipe(UserSchema, v.description('The user who created the file.')),
            last_touched_by: v.optional(
              v.pipe(UserSchema, v.description('The user who last modified the file contents.')),
            ),
            thumbnail_url: v.optional(
              v.pipe(v.string(), v.description('A URL to a thumbnail image of the file.')),
            ),
            editorType: v.pipe(
              v.picklist(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make']),
              v.description('The type of editor associated with this file.'),
            ),
            role: v.optional(
              v.pipe(
                RoleSchema,
                v.description(
                  'The role of the user making the API request in relation to the file.',
                ),
              ),
            ),
            link_access: v.optional(
              v.pipe(
                LinkAccessSchema,
                v.description('Access policy for users who have the link to the file.'),
              ),
            ),
            url: v.optional(v.pipe(v.string(), v.description('The URL of the file.'))),
            version: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
                ),
              ),
            ),
          }),
          v.description('The file metadata.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyDuplicate: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder to create the duplicated file in.'),
        ),
      }),
    )
    .output(
      v.object({
        file_key: v.pipe(
          v.string(),
          v.description('The key of the newly created standalone file.'),
        ),
        name: v.pipe(v.string(), v.description('The name of the duplicated file.')),
        folder_id: v.pipe(
          v.string(),
          v.description('The ID of the folder containing the duplicated file.'),
        ),
        editor_type: v.pipe(
          v.picklist(['figma', 'figjam', 'slides', 'buzz', 'make']),
          v.description('The type of editor associated with the duplicated file.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the duplicated file was created.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Teams: t.procedure
    .input(CreateTeamRequestSchema)
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamId: t.procedure
    .input(v.object({ team_id: v.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdInvites: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        emails: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.email())), v.minLength(1), v.maxLength(99)),
          v.description('The email addresses to invite.'),
        ),
        role: v.pipe(
          v.picklist(['viewer', 'editor', 'admin']),
          v.description(
            'The role to grant each invited member. Existing roles are never downgraded.',
          ),
        ),
      }),
    )
    .output(
      v.object({
        invites: v.pipe(
          v.array(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The normalized email address that was invited.'),
              ),
              role: v.pipe(
                v.picklist(['viewer', 'editor', 'admin']),
                v.description(
                  'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
                ),
              ),
            }),
          ),
          v.description(
            'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          ),
        ),
        errors: v.pipe(
          v.array(
            v.object({
              email: v.pipe(
                v.pipe(v.string(), v.email()),
                v.description('The normalized email address that could not be invited.'),
              ),
              error: v.pipe(
                v.string(),
                v.description('A human-readable explanation of the failure.'),
              ),
            }),
          ),
          v.description(
            'The email addresses that could not be invited. The other addresses in the request are still processed.',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdProjects: t.procedure
    .input(v.object({ team_id: v.string() }))
    .output(
      v.object({
        name: v.pipe(v.string(), v.description("The team's name.")),
        projects: v.pipe(v.array(ProjectSchema), v.description('An array of projects.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMeta: t.procedure
    .input(v.object({ project_id: v.string() }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.description('The unique identifier of the project.')),
        name: v.pipe(v.string(), v.description('The name of the project.')),
        thumbnail_url: v.pipe(
          v.nullable(v.string()),
          v.description(
            'A URL to a thumbnail image of the project. May be null if the project has no files.',
          ),
        ),
        file_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of files in the project.'),
        ),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the project was last updated.'),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The UTC ISO 8601 time at which the project was created.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdFiles: t.procedure
    .input(v.object({ project_id: v.string(), branch_data: v.optional(v.boolean(), false) }))
    .output(
      v.object({
        name: v.pipe(v.string(), v.description("The project's name.")),
        files: v.pipe(
          v.array(
            v.object({
              key: v.pipe(v.string(), v.description("The file's key.")),
              name: v.pipe(v.string(), v.description("The file's name.")),
              thumbnail_url: v.optional(
                v.pipe(v.string(), v.description("The file's thumbnail URL.")),
              ),
              last_modified: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description('The UTC ISO 8601 time at which the file was last modified.'),
              ),
            }),
          ),
          v.description('An array of files.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdFolders: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        name: v.pipe(v.string(), v.description('The name of the folder.')),
        sharing_audience_control: v.pipe(
          v.picklist(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
          v.description(
            'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        FolderSchema,
        v.object({
          sharing_audience_control: v.pipe(
            v.picklist([
              'plan_view',
              'plan_edit',
              'invite_only',
              'workspace_view',
              'workspace_edit',
            ]),
            v.description('The audience that can access the folder.'),
          ),
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The time at which the folder was created.'),
          ),
        }),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVersions: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        page_size: v.optional(v.pipe(v.number(), v.maxValue(50))),
        before: v.optional(v.number()),
        after: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        versions: v.pipe(v.array(VersionSchema), v.description('An array of versions.')),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComments: t.procedure
    .input(v.object({ file_key: v.string(), as_md: v.optional(v.boolean()) }))
    .output(
      v.object({
        comments: v.pipe(v.array(CommentSchema), v.description('An array of comments.')),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyComments: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        message: v.pipe(v.string(), v.description('The text contents of the comment to post.')),
        comment_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
            ),
          ),
        ),
        client_meta: v.optional(
          v.pipe(
            v.union([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema]),
            v.description('The position where to place the comment.'),
          ),
        ),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentId: t.procedure
    .input(v.object({ file_key: v.string(), comment_id: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(
      v.object({ file_key: v.string(), comment_id: v.string(), cursor: v.optional(v.string()) }),
    )
    .output(
      v.object({
        reactions: v.pipe(v.array(ReactionSchema), v.description('An array of reactions.')),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(v.object({ file_key: v.string(), comment_id: v.string(), emoji: EmojiSchema }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(v.object({ file_key: v.string(), comment_id: v.string(), emoji: EmojiSchema }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure
    .output(
      v.intersect([
        UserSchema,
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
            ),
          ),
        }),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponents: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        page_size: v.optional(v.number(), 30),
        after: v.optional(v.number()),
        before: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          components: v.array(PublishedComponentSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponents: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ components: v.array(PublishedComponentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentsKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PublishedComponentSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponentSets: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        page_size: v.optional(v.number(), 30),
        after: v.optional(v.number()),
        before: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          component_sets: v.array(PublishedComponentSetSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponentSets: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ component_sets: v.array(PublishedComponentSetSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentSetsKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PublishedComponentSetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdStyles: t.procedure
    .input(
      v.object({
        team_id: v.string(),
        page_size: v.optional(v.number(), 30),
        after: v.optional(v.number()),
        before: v.optional(v.number()),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          styles: v.array(PublishedStyleSchema),
          cursor: v.optional(ResponseCursorSchema),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyStyles: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({ styles: v.array(PublishedStyleSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StylesKey: t.procedure
    .input(v.object({ key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The status of the request.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PublishedStyleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ActivityLogs: t.procedure
    .input(
      v.object({
        events: v.optional(v.string()),
        start_time: v.optional(v.number()),
        end_time: v.optional(v.number()),
        limit: v.optional(v.number()),
        order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: v.pipe(v.literal(200), v.description('The response status code.')),
          error: v.pipe(
            v.literal(false),
            v.description('For successful requests, this value is always `false`.'),
          ),
          meta: v.partial(
            v.object({
              activity_logs: v.pipe(
                v.array(ActivityLogSchema),
                v.description(
                  'An array of activity logs sorted by timestamp in ascending order by default.',
                ),
              ),
              cursor: v.pipe(
                v.string(),
                v.description('Encodes the last event (the most recent event)'),
              ),
              next_page: v.pipe(
                v.boolean(),
                v.description('Whether there is a next page of events'),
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
      v.object({
        token_type: v.optional(
          v.pipe(
            v.picklist(['plan_access_token', 'developer_token', 'oauth_token']),
            v.description('Filter by the type of token used for authentication.'),
          ),
        ),
        token: v.optional(
          v.pipe(
            v.string(),
            v.description('Filter by token value(s). Multiple values can be separated by commas.'),
          ),
        ),
        token_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        user_email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        ip_address: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
            ),
          ),
        ),
        event_source: v.optional(
          v.pipe(v.picklist(['rest_api', 'mcp_server']), v.description('Filter by event source.')),
        ),
        date_range: v.pipe(
          v.optional(v.picklist(['last_24h', 'last_7d', 'last_30d']), 'last_30d'),
          v.description('Filter by date range.'),
        ),
        limit: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
          v.description('Maximum number of entries to return.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description('A cursor returned from a previous request, used for pagination.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          items: v.pipe(
            v.array(DeveloperLogSchema),
            v.description(
              'An array of developer log entries sorted by timestamp in descending order.',
            ),
          ),
          cursor: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
              ),
            ),
          ),
          has_more: v.pipe(
            v.boolean(),
            v.description('Whether there are more results available after this page.'),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageDaily: t.procedure
    .input(
      v.object({
        start_date: v.string(),
        end_date: v.string(),
        user_email: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 1000),
        cursor: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.array(AiUsageDailyRowSchema),
          v.description(
            'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          ),
        ),
        next_cursor: v.pipe(
          v.string(),
          v.description(
            'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
          ),
        ),
        has_next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of results to fetch.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payments: t.procedure
    .input(
      v.partial(
        v.object({
          plugin_payment_token: v.string(),
          user_id: v.string(),
          community_file_id: v.string(),
          plugin_id: v.string(),
          widget_id: v.string(),
        }),
      ),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: PaymentInformationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesLocal: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          variables: v.pipe(
            v.record(v.string(), LocalVariableSchema),
            v.description('A map of variable ids to variables'),
          ),
          variableCollections: v.pipe(
            v.record(v.string(), LocalVariableCollectionSchema),
            v.description('A map of variable collection ids to variable collections'),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesPublished: t.procedure
    .input(v.object({ file_key: v.string() }))
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          variables: v.pipe(
            v.record(v.string(), PublishedVariableSchema),
            v.description('A map of variable ids to variables'),
          ),
          variableCollections: v.pipe(
            v.record(v.string(), PublishedVariableCollectionSchema),
            v.description('A map of variable collection ids to variable collections'),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyVariables: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        variableCollections: v.optional(
          v.pipe(
            v.array(VariableCollectionChangeSchema),
            v.description('For creating, updating, and deleting variable collections.'),
          ),
        ),
        variableModes: v.optional(
          v.pipe(
            v.array(VariableModeChangeSchema),
            v.description(
              'For creating, updating, and deleting modes within variable collections.',
            ),
          ),
        ),
        variables: v.optional(
          v.pipe(
            v.array(VariableChangeSchema),
            v.description('For creating, updating, and deleting variables.'),
          ),
        ),
        variableModeValues: v.optional(
          v.pipe(
            v.array(VariableModeValueSchema),
            v.description('For setting a specific value, given a variable and a mode.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        status: v.pipe(v.literal(200), v.description('The response status code.')),
        error: v.pipe(
          v.literal(false),
          v.description('For successful requests, this value is always `false`.'),
        ),
        meta: v.object({
          tempIdToRealId: v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'A map of temporary ids in the request to the real ids of the newly created objects',
            ),
          ),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyDevResources: t.procedure
    .input(v.object({ file_key: v.string(), node_ids: v.optional(v.string()) }))
    .output(
      v.object({
        dev_resources: v.pipe(
          v.array(DevResourceSchema),
          v.description('An array of dev resources.'),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DevResources: t.procedure
    .input(
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              id: v.pipe(v.string(), v.description('Unique identifier of the dev resource')),
              name: v.optional(v.pipe(v.string(), v.description('The name of the dev resource.'))),
              url: v.optional(v.pipe(v.string(), v.description('The URL of the dev resource.'))),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    )
    .output(
      v.pipe(
        v.looseObject({
          links_updated: v.optional(
            v.pipe(v.array(DevResourceSchema), v.description('An array of links updated.')),
          ),
          errors: v.optional(
            v.pipe(
              v.array(
                v.object({
                  id: v.optional(v.pipe(v.string(), v.description('The id of the dev resource.'))),
                  error: v.pipe(v.string(), v.description('The error message.')),
                }),
              ),
              v.description('An array of errors.'),
            ),
          ),
        }),
        v.check((input) => ['links_created'].every((key) => Object.hasOwn(input, key))),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevResources: t.procedure
    .input(
      v.object({
        dev_resources: v.pipe(
          v.array(
            v.object({
              name: v.pipe(v.string(), v.description('The name of the dev resource.')),
              url: v.pipe(v.string(), v.description('The URL of the dev resource.')),
              file_key: v.pipe(
                v.string(),
                v.description('The file key where the dev resource belongs.'),
              ),
              node_id: v.pipe(
                v.string(),
                v.description('The target node to attach the dev resource to.'),
              ),
            }),
          ),
          v.description('An array of dev resources.'),
        ),
      }),
    )
    .output(
      v.object({
        links_created: v.pipe(
          v.array(DevResourceSchema),
          v.description('An array of links created.'),
        ),
        errors: v.optional(
          v.pipe(
            v.array(
              v.object({
                file_key: v.optional(
                  v.pipe(v.nullable(v.string()), v.description('The file key.')),
                ),
                node_id: v.optional(v.pipe(v.nullable(v.string()), v.description('The node id.'))),
                error: v.pipe(v.string(), v.description('The error message.')),
              }),
            ),
            v.description('An array of errors.'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyDevResourcesDevResourceId: t.procedure
    .input(v.object({ file_key: v.string(), dev_resource_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentActions: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['component', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsComponentActionsByAssetSchema),
            v.array(LibraryAnalyticsComponentActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentUsages: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['component', 'file']),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsComponentUsagesByAssetSchema),
            v.array(LibraryAnalyticsComponentUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleActions: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['style', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsStyleActionsByAssetSchema),
            v.array(LibraryAnalyticsStyleActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleUsages: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['style', 'file']),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsStyleUsagesByAssetSchema),
            v.array(LibraryAnalyticsStyleUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableActions: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['variable', 'team']),
        start_date: v.optional(v.string()),
        end_date: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsVariableActionsByAssetSchema),
            v.array(LibraryAnalyticsVariableActionsByTeamSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableUsages: t.procedure
    .input(
      v.object({
        file_key: v.string(),
        cursor: v.optional(v.string()),
        group_by: v.picklist(['variable', 'file']),
      }),
    )
    .output(
      v.object({
        rows: v.pipe(
          v.union([
            v.array(LibraryAnalyticsVariableUsagesByAssetSchema),
            v.array(LibraryAnalyticsVariableUsagesByFileSchema),
          ]),
          v.description('An array of analytics data.'),
        ),
        next_page: v.pipe(
          v.boolean(),
          v.description('Whether there is a next page of data that can be fetched.'),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Oembed: t.procedure
    .input(
      v.object({
        url: v.string(),
        maxwidth: v.optional(v.pipe(v.number(), v.integer()), 800),
        maxheight: v.optional(v.pipe(v.number(), v.integer()), 450),
      }),
    )
    .output(
      v.object({
        version: v.pipe(
          v.string(),
          v.description('The oEmbed specification version. Always "1.0".'),
        ),
        type: v.pipe(v.string(), v.description('The oEmbed response type. Always "rich".')),
        title: v.pipe(
          v.string(),
          v.description('The title of the Figma file or published Make site.'),
        ),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description('The key of the Figma file. Not present for published Makes'),
          ),
        ),
        url: v.pipe(v.string(), v.description('The canonical URL of the resource.')),
        provider_name: v.pipe(
          v.string(),
          v.description('The name of the content provider. Always "Figma" or "Make".'),
        ),
        provider_url: v.pipe(
          v.string(),
          v.description(
            'The URL of the content provider\'s website. Always "https://www.figma.com".',
          ),
        ),
        cache_age: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Suggested cache lifetime for this response in seconds. Always 3600.'),
        ),
        width: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Width of the embed in pixels.'),
        ),
        height: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Height of the embed in pixels.'),
        ),
        html: v.pipe(
          v.string(),
          v.description(
            'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
          ),
        ),
        is_published_site: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Only present and "true" when the resource is a published Make.'),
          ),
        ),
        folder_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the folder containing the file, if the file resides in a folder.',
            ),
          ),
        ),
        thumbnail_url: v.optional(
          v.pipe(v.string(), v.description('URL of a thumbnail image for the file.')),
        ),
        thumbnail_width: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Width of the thumbnail image in pixels.'),
          ),
        ),
        thumbnail_height: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Height of the thumbnail image in pixels.'),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
