import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        file_key: z.string(),
        version: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        depth: z.number().exactOptional(),
        geometry: z.string().exactOptional(),
        plugin_data: z.string().exactOptional(),
        branch_data: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
        role: RoleSchema.meta({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: z
          .enum(['figma', 'figjam'])
          .meta({ description: 'The type of editor associated with this file.' }),
        thumbnailUrl: z
          .string()
          .meta({ description: 'A URL to a thumbnail image of the file.' })
          .exactOptional(),
        version: z
          .string()
          .meta({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
        document: DocumentNodeSchema,
        components: z
          .record(z.string(), ComponentSchema)
          .meta({ description: 'A mapping from component IDs to component metadata.' }),
        componentSets: z
          .record(z.string(), ComponentSetSchema)
          .meta({ description: 'A mapping from component set IDs to component set metadata.' }),
        schemaVersion: z
          .number()
          .default(0)
          .meta({ description: 'The version of the file schema that this file uses.' }),
        styles: z
          .record(z.string(), StyleSchema)
          .meta({ description: 'A mapping from style IDs to style metadata.' }),
        linkAccess: z
          .string()
          .meta({ description: 'The share permission level of the file link.' })
          .exactOptional(),
        mainFileKey: z
          .string()
          .meta({
            description:
              'The key of the main file for this file. If present, this file is a component or component set.',
          })
          .exactOptional(),
        branches: z
          .array(
            z.object({
              key: z.string().meta({ description: 'The key of the branch.' }),
              name: z.string().meta({ description: 'The name of the branch.' }),
              thumbnail_url: z
                .string()
                .meta({ description: 'A URL to a thumbnail image of the branch.' }),
              last_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The UTC ISO 8601 time at which the branch was last modified.',
                }),
            }),
          )
          .meta({ description: 'A list of branches for this file.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyNodes: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        ids: z.string(),
        version: z.string().exactOptional(),
        depth: z.number().exactOptional(),
        geometry: z.string().exactOptional(),
        plugin_data: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        name: z.string().meta({ description: 'The name of the file as it appears in the editor.' }),
        role: RoleSchema.meta({
          description: 'The role of the user making the API request in relation to the file.',
        }),
        lastModified: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the file was last modified.' }),
        editorType: z
          .enum(['figma', 'figjam'])
          .meta({ description: 'The type of editor associated with this file.' }),
        thumbnailUrl: z.string().meta({ description: 'A URL to a thumbnail image of the file.' }),
        version: z
          .string()
          .meta({
            description:
              'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
          }),
        nodes: z
          .record(
            z.string(),
            z.object({
              document: NodeSchema,
              components: z
                .record(z.string(), ComponentSchema)
                .meta({ description: 'A mapping from component IDs to component metadata.' }),
              componentSets: z
                .record(z.string(), ComponentSetSchema)
                .meta({
                  description: 'A mapping from component set IDs to component set metadata.',
                }),
              schemaVersion: z
                .number()
                .default(0)
                .meta({ description: 'The version of the file schema that this file uses.' }),
              styles: z
                .record(z.string(), StyleSchema)
                .meta({ description: 'A mapping from style IDs to style metadata.' }),
            }),
          )
          .meta({ description: 'A mapping from node IDs to node metadata.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ImagesFileKey: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        ids: z.string(),
        version: z.string().exactOptional(),
        scale: z.number().min(0.01).max(4).exactOptional(),
        format: z.enum(['jpg', 'png', 'svg', 'pdf']).default('png').exactOptional(),
        svg_outline_text: z.boolean().default(true).exactOptional(),
        svg_include_id: z.boolean().default(false).exactOptional(),
        svg_include_node_id: z.boolean().default(false).exactOptional(),
        svg_simplify_stroke: z.boolean().default(true).exactOptional(),
        contents_only: z.boolean().default(true).exactOptional(),
        use_absolute_bounds: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        err: z
          .null()
          .meta({ description: 'For successful requests, this value is always `null`.' }),
        images: z
          .record(
            z.string(),
            z.url().nullable().meta({ description: 'A URL to the requested image.' }),
          )
          .meta({ description: 'A map from node IDs to URLs of the rendered images.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyImages: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        status: z.literal(200).meta({ description: 'Status code' }),
        meta: z.object({
          images: z
            .record(z.string(), z.url().meta({ description: 'A URL to the requested image fill.' }))
            .meta({ description: 'A map of image references to URLs of the image fills.' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyMeta: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        file: z
          .object({
            name: z.string().meta({ description: 'The name of the file.' }),
            folder_name: z
              .string()
              .meta({ description: 'The name of the project containing the file.' })
              .exactOptional(),
            last_touched_at: z.iso
              .datetime({ offset: true })
              .meta({
                description: 'The UTC ISO 8601 time at which the file content was last modified.',
              }),
            creator: UserSchema.meta({ description: 'The user who created the file.' }),
            last_touched_by: UserSchema.meta({
              description: 'The user who last modified the file contents.',
            }).exactOptional(),
            thumbnail_url: z
              .string()
              .meta({ description: 'A URL to a thumbnail image of the file.' })
              .exactOptional(),
            editorType: z
              .enum(['figma', 'figjam', 'slides', 'buzz', 'sites', 'make'])
              .meta({ description: 'The type of editor associated with this file.' }),
            role: RoleSchema.meta({
              description: 'The role of the user making the API request in relation to the file.',
            }).exactOptional(),
            link_access: LinkAccessSchema.meta({
              description: 'Access policy for users who have the link to the file.',
            }).exactOptional(),
            url: z.string().meta({ description: 'The URL of the file.' }).exactOptional(),
            version: z
              .string()
              .meta({
                description:
                  'The version number of the file. This number is incremented when a file is modified and can be used to check if the file has changed between requests.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The file metadata.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyDuplicate: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        folder_id: z
          .string()
          .meta({ description: 'The ID of the folder to create the duplicated file in.' }),
      }),
    )
    .output(
      z.object({
        file_key: z.string().meta({ description: 'The key of the newly created standalone file.' }),
        name: z.string().meta({ description: 'The name of the duplicated file.' }),
        folder_id: z
          .string()
          .meta({ description: 'The ID of the folder containing the duplicated file.' }),
        editor_type: z
          .enum(['figma', 'figjam', 'slides', 'buzz', 'make'])
          .meta({ description: 'The type of editor associated with the duplicated file.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the duplicated file was created.' }),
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
    .input(z.object({ team_id: z.string() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdInvites: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        emails: z
          .array(z.email())
          .min(1)
          .max(99)
          .meta({ description: 'The email addresses to invite.' }),
        role: z
          .enum(['viewer', 'editor', 'admin'])
          .meta({
            description:
              'The role to grant each invited member. Existing roles are never downgraded.',
          }),
      }),
    )
    .output(
      z.object({
        invites: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'The normalized email address that was invited.' }),
              role: z
                .enum(['viewer', 'editor', 'admin'])
                .meta({
                  description:
                    'The requested team role. Existing roles are never downgraded, so a user already on the team can have a higher role.',
                }),
            }),
          )
          .meta({
            description:
              'The email addresses that were invited, including users already on the team, whose role is kept or raised. An invitation can still require approval from an organization admin before the user joins the team.',
          }),
        errors: z
          .array(
            z.object({
              email: z
                .email()
                .meta({ description: 'The normalized email address that could not be invited.' }),
              error: z
                .string()
                .meta({ description: 'A human-readable explanation of the failure.' }),
            }),
          )
          .meta({
            description:
              'The email addresses that could not be invited. The other addresses in the request are still processed.',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdProjects: t.procedure
    .input(z.object({ team_id: z.string() }))
    .output(
      z.object({
        name: z.string().meta({ description: "The team's name." }),
        projects: z.array(ProjectSchema).meta({ description: 'An array of projects.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMeta: t.procedure
    .input(z.object({ project_id: z.string() }))
    .output(
      z.object({
        id: z.string().meta({ description: 'The unique identifier of the project.' }),
        name: z.string().meta({ description: 'The name of the project.' }),
        thumbnail_url: z
          .string()
          .nullable()
          .meta({
            description:
              'A URL to a thumbnail image of the project. May be null if the project has no files.',
          }),
        file_count: z.int().meta({ description: 'The number of files in the project.' }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the project was last updated.' }),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The UTC ISO 8601 time at which the project was created.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdFiles: t.procedure
    .input(
      z.object({ project_id: z.string(), branch_data: z.boolean().default(false).exactOptional() }),
    )
    .output(
      z.object({
        name: z.string().meta({ description: "The project's name." }),
        files: z
          .array(
            z.object({
              key: z.string().meta({ description: "The file's key." }),
              name: z.string().meta({ description: "The file's name." }),
              thumbnail_url: z
                .string()
                .meta({ description: "The file's thumbnail URL." })
                .exactOptional(),
              last_modified: z.iso
                .datetime({ offset: true })
                .meta({
                  description: 'The UTC ISO 8601 time at which the file was last modified.',
                }),
            }),
          )
          .meta({ description: 'An array of files.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TeamsTeamIdFolders: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        name: z.string().meta({ description: 'The name of the folder.' }),
        sharing_audience_control: z
          .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
          .meta({
            description:
              'The audience that can access the folder. Workspace audiences require the specified team to belong to a workspace.',
          }),
      }),
    )
    .output(
      z.intersection(
        FolderSchema,
        z.object({
          sharing_audience_control: z
            .enum(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit'])
            .meta({ description: 'The audience that can access the folder.' }),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'The time at which the folder was created.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVersions: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        page_size: z.number().max(50).exactOptional(),
        before: z.number().exactOptional(),
        after: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        versions: z.array(VersionSchema).meta({ description: 'An array of versions.' }),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComments: t.procedure
    .input(z.object({ file_key: z.string(), as_md: z.boolean().exactOptional() }))
    .output(
      z.object({ comments: z.array(CommentSchema).meta({ description: 'An array of comments.' }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyComments: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        message: z.string().meta({ description: 'The text contents of the comment to post.' }),
        comment_id: z
          .string()
          .meta({
            description:
              'The ID of the comment to reply to, if any. This must be a root comment. You cannot reply to other replies (a comment that has a parent_id).',
          })
          .exactOptional(),
        client_meta: z
          .xor([VectorSchema, FrameOffsetSchema, RegionSchema, FrameOffsetRegionSchema])
          .meta({ description: 'The position where to place the comment.' })
          .exactOptional(),
      }),
    )
    .output(CommentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentId: t.procedure
    .input(z.object({ file_key: z.string(), comment_id: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        comment_id: z.string(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        reactions: z.array(ReactionSchema).meta({ description: 'An array of reactions.' }),
        pagination: ResponsePaginationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(z.object({ file_key: z.string(), comment_id: z.string(), emoji: EmojiSchema }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyCommentsCommentIdReactions: t.procedure
    .input(z.object({ file_key: z.string(), comment_id: z.string(), emoji: EmojiSchema }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Me: t.procedure
    .output(
      z.intersection(
        UserSchema,
        z.object({
          email: z
            .string()
            .meta({
              description:
                "Email associated with the user's account. This property is only present on the /v1/me endpoint.",
            }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponents: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        page_size: z.number().default(30).exactOptional(),
        after: z.number().exactOptional(),
        before: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          components: z.array(PublishedComponentSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponents: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ components: z.array(PublishedComponentSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentsKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PublishedComponentSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdComponentSets: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        page_size: z.number().default(30).exactOptional(),
        after: z.number().exactOptional(),
        before: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          component_sets: z.array(PublishedComponentSetSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyComponentSets: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ component_sets: z.array(PublishedComponentSetSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ComponentSetsKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PublishedComponentSetSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TeamsTeamIdStyles: t.procedure
    .input(
      z.object({
        team_id: z.string(),
        page_size: z.number().default(30).exactOptional(),
        after: z.number().exactOptional(),
        before: z.number().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          styles: z.array(PublishedStyleSchema),
          cursor: ResponseCursorSchema.exactOptional(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyStyles: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({ styles: z.array(PublishedStyleSchema) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1StylesKey: t.procedure
    .input(z.object({ key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The status of the request.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PublishedStyleSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ActivityLogs: t.procedure
    .input(
      z.object({
        events: z.string().exactOptional(),
        start_time: z.number().exactOptional(),
        end_time: z.number().exactOptional(),
        limit: z.number().exactOptional(),
        order: z.enum(['asc', 'desc']).default('asc').exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }).exactOptional(),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' })
          .exactOptional(),
        meta: z
          .object({
            activity_logs: z
              .array(ActivityLogSchema)
              .meta({
                description:
                  'An array of activity logs sorted by timestamp in ascending order by default.',
              })
              .exactOptional(),
            cursor: z
              .string()
              .meta({ description: 'Encodes the last event (the most recent event)' })
              .exactOptional(),
            next_page: z
              .boolean()
              .meta({ description: 'Whether there is a next page of events' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DeveloperLogs: t.procedure
    .input(
      z.object({
        token_type: z
          .enum(['plan_access_token', 'developer_token', 'oauth_token'])
          .meta({ description: 'Filter by the type of token used for authentication.' })
          .exactOptional(),
        token: z
          .string()
          .meta({
            description: 'Filter by token value(s). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        token_name: z
          .string()
          .meta({
            description:
              'Filter by token name prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        user_email: z
          .string()
          .meta({
            description:
              'Filter by user email prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        ip_address: z
          .string()
          .meta({
            description:
              'Filter by IP address prefix(es). Multiple values can be separated by commas.',
          })
          .exactOptional(),
        event_source: z
          .enum(['rest_api', 'mcp_server'])
          .meta({ description: 'Filter by event source.' })
          .exactOptional(),
        date_range: z
          .enum(['last_24h', 'last_7d', 'last_30d'])
          .default('last_30d')
          .meta({ description: 'Filter by date range.' })
          .exactOptional(),
        limit: z
          .int()
          .min(1)
          .max(100)
          .default(25)
          .meta({ description: 'Maximum number of entries to return.' })
          .exactOptional(),
        cursor: z
          .string()
          .meta({ description: 'A cursor returned from a previous request, used for pagination.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          items: z
            .array(DeveloperLogSchema)
            .meta({
              description:
                'An array of developer log entries sorted by timestamp in descending order.',
            }),
          cursor: z
            .string()
            .nullable()
            .meta({
              description:
                'A cursor for pagination. Pass this value as the `cursor` parameter in the next request to retrieve the next page of results. `null` when there are no more results.',
            })
            .exactOptional(),
          has_more: z
            .boolean()
            .meta({ description: 'Whether there are more results available after this page.' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageDaily: t.procedure
    .input(
      z.object({
        start_date: z.string(),
        end_date: z.string(),
        user_email: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(1000).exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rows: z
          .array(AiUsageDailyRowSchema)
          .meta({
            description:
              'Per-user, per-day AI credit usage aggregates, ordered by `day`, then user, then `editor_type`.',
          }),
        next_cursor: z
          .string()
          .meta({
            description:
              'An opaque cursor to pass as the `cursor` query parameter to fetch the next page. Empty when there are no more pages.',
          }),
        has_next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of results to fetch.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Payments: t.procedure
    .input(
      z.object({
        plugin_payment_token: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        community_file_id: z.string().exactOptional(),
        plugin_id: z.string().exactOptional(),
        widget_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: PaymentInformationSchema,
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesLocal: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          variables: z
            .record(z.string(), LocalVariableSchema)
            .meta({ description: 'A map of variable ids to variables' }),
          variableCollections: z
            .record(z.string(), LocalVariableCollectionSchema)
            .meta({ description: 'A map of variable collection ids to variable collections' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyVariablesPublished: t.procedure
    .input(z.object({ file_key: z.string() }))
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          variables: z
            .record(z.string(), PublishedVariableSchema)
            .meta({ description: 'A map of variable ids to variables' }),
          variableCollections: z
            .record(z.string(), PublishedVariableCollectionSchema)
            .meta({ description: 'A map of variable collection ids to variable collections' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FilesFileKeyVariables: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        variableCollections: z
          .array(VariableCollectionChangeSchema)
          .meta({ description: 'For creating, updating, and deleting variable collections.' })
          .exactOptional(),
        variableModes: z
          .array(VariableModeChangeSchema)
          .meta({
            description: 'For creating, updating, and deleting modes within variable collections.',
          })
          .exactOptional(),
        variables: z
          .array(VariableChangeSchema)
          .meta({ description: 'For creating, updating, and deleting variables.' })
          .exactOptional(),
        variableModeValues: z
          .array(VariableModeValueSchema)
          .meta({ description: 'For setting a specific value, given a variable and a mode.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        status: z.literal(200).meta({ description: 'The response status code.' }),
        error: z
          .literal(false)
          .meta({ description: 'For successful requests, this value is always `false`.' }),
        meta: z.object({
          tempIdToRealId: z
            .record(z.string(), z.string())
            .meta({
              description:
                'A map of temporary ids in the request to the real ids of the newly created objects',
            }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FilesFileKeyDevResources: t.procedure
    .input(z.object({ file_key: z.string(), node_ids: z.string().exactOptional() }))
    .output(
      z.object({
        dev_resources: z
          .array(DevResourceSchema)
          .meta({ description: 'An array of dev resources.' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DevResources: t.procedure
    .input(
      z.object({
        dev_resources: z
          .array(
            z.object({
              id: z.string().meta({ description: 'Unique identifier of the dev resource' }),
              name: z
                .string()
                .meta({ description: 'The name of the dev resource.' })
                .exactOptional(),
              url: z.string().meta({ description: 'The URL of the dev resource.' }).exactOptional(),
            }),
          )
          .meta({ description: 'An array of dev resources.' }),
      }),
    )
    .output(
      z
        .looseObject({
          links_updated: z
            .array(DevResourceSchema)
            .meta({ description: 'An array of links updated.' })
            .exactOptional(),
          errors: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The id of the dev resource.' }).exactOptional(),
                error: z.string().meta({ description: 'The error message.' }),
              }),
            )
            .meta({ description: 'An array of errors.' })
            .exactOptional(),
        })
        .refine((val) => ['links_created'].every((key) => Object.hasOwn(val, key))),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DevResources: t.procedure
    .input(
      z.object({
        dev_resources: z
          .array(
            z.object({
              name: z.string().meta({ description: 'The name of the dev resource.' }),
              url: z.string().meta({ description: 'The URL of the dev resource.' }),
              file_key: z
                .string()
                .meta({ description: 'The file key where the dev resource belongs.' }),
              node_id: z
                .string()
                .meta({ description: 'The target node to attach the dev resource to.' }),
            }),
          )
          .meta({ description: 'An array of dev resources.' }),
      }),
    )
    .output(
      z.object({
        links_created: z
          .array(DevResourceSchema)
          .meta({ description: 'An array of links created.' }),
        errors: z
          .array(
            z.object({
              file_key: z
                .string()
                .nullable()
                .meta({ description: 'The file key.' })
                .exactOptional(),
              node_id: z.string().nullable().meta({ description: 'The node id.' }).exactOptional(),
              error: z.string().meta({ description: 'The error message.' }),
            }),
          )
          .meta({ description: 'An array of errors.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FilesFileKeyDevResourcesDevResourceId: t.procedure
    .input(z.object({ file_key: z.string(), dev_resource_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentActions: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['component', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsComponentActionsByAssetSchema),
            z.array(LibraryAnalyticsComponentActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyComponentUsages: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['component', 'file']),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsComponentUsagesByAssetSchema),
            z.array(LibraryAnalyticsComponentUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleActions: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['style', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsStyleActionsByAssetSchema),
            z.array(LibraryAnalyticsStyleActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyStyleUsages: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['style', 'file']),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsStyleUsagesByAssetSchema),
            z.array(LibraryAnalyticsStyleUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableActions: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['variable', 'team']),
        start_date: z.string().exactOptional(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsVariableActionsByAssetSchema),
            z.array(LibraryAnalyticsVariableActionsByTeamSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AnalyticsLibrariesFileKeyVariableUsages: t.procedure
    .input(
      z.object({
        file_key: z.string(),
        cursor: z.string().exactOptional(),
        group_by: z.enum(['variable', 'file']),
      }),
    )
    .output(
      z.object({
        rows: z
          .xor([
            z.array(LibraryAnalyticsVariableUsagesByAssetSchema),
            z.array(LibraryAnalyticsVariableUsagesByFileSchema),
          ])
          .meta({ description: 'An array of analytics data.' }),
        next_page: z
          .boolean()
          .meta({ description: 'Whether there is a next page of data that can be fetched.' }),
        cursor: z
          .string()
          .meta({
            description:
              'The cursor to use to fetch the next page of data. Not present if next_page is false.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Oembed: t.procedure
    .input(
      z.object({
        url: z.string(),
        maxwidth: z.int().default(800).exactOptional(),
        maxheight: z.int().default(450).exactOptional(),
      }),
    )
    .output(
      z.object({
        version: z
          .string()
          .meta({ description: 'The oEmbed specification version. Always "1.0".' }),
        type: z.string().meta({ description: 'The oEmbed response type. Always "rich".' }),
        title: z
          .string()
          .meta({ description: 'The title of the Figma file or published Make site.' }),
        key: z
          .string()
          .meta({ description: 'The key of the Figma file. Not present for published Makes' })
          .exactOptional(),
        url: z.string().meta({ description: 'The canonical URL of the resource.' }),
        provider_name: z
          .string()
          .meta({ description: 'The name of the content provider. Always "Figma" or "Make".' }),
        provider_url: z
          .string()
          .meta({
            description:
              'The URL of the content provider\'s website. Always "https://www.figma.com".',
          }),
        cache_age: z
          .int()
          .meta({
            description: 'Suggested cache lifetime for this response in seconds. Always 3600.',
          }),
        width: z.int().meta({ description: 'Width of the embed in pixels.' }),
        height: z.int().meta({ description: 'Height of the embed in pixels.' }),
        html: z
          .string()
          .meta({
            description:
              'The HTML for embedding the file. Contains an iframe pointing to the Figma embed URL.',
          }),
        is_published_site: z
          .boolean()
          .meta({ description: 'Only present and "true" when the resource is a published Make.' })
          .exactOptional(),
        folder_name: z
          .string()
          .meta({
            description:
              'The name of the folder containing the file, if the file resides in a folder.',
          })
          .exactOptional(),
        thumbnail_url: z
          .string()
          .meta({ description: 'URL of a thumbnail image for the file.' })
          .exactOptional(),
        thumbnail_width: z
          .int()
          .meta({ description: 'Width of the thumbnail image in pixels.' })
          .exactOptional(),
        thumbnail_height: z
          .int()
          .meta({ description: 'Height of the thumbnail image in pixels.' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
