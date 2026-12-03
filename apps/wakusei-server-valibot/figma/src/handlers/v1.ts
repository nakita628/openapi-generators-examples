import { os } from '@orpc/server'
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

export const getV1FilesFileKey = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}',
    tags: ['Files'],
    summary: 'Get file JSON',
    description:
      'Returns the document identified by `file_key` as a JSON object. The file key can be parsed from any Figma file url: `https://www.figma.com/file/{file_key}/{title}`.\n\nThe `document` property contains a node of type `DOCUMENT`.\n\nThe `components` property contains a mapping from node IDs to component metadata. This is to help you determine which components each instance comes from.',
    successDescription: 'Response from the GET /v1/files/{file_key} endpoint.',
  })
  .input(
    v.object({
      file_key: v.string(),
      version: v.optional(v.string()),
      ids: v.optional(v.string()),
      depth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      geometry: v.optional(v.string()),
      plugin_data: v.optional(v.string()),
      branch_data: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the file as it appears in the editor.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyNodes = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/nodes',
    tags: ['Files'],
    summary: 'Get file JSON for specific nodes',
    description:
      'Returns the nodes referenced to by `ids` as a JSON object. The nodes are retrieved from the Figma file referenced to by `file_key`.\n\nThe node ID and file key can be parsed from any Figma node url: `https://www.figma.com/file/{file_key}/{title}?node-id={id}`\n\nThe `name`, `lastModified`, `thumbnailUrl`, `editorType`, and `version` attributes are all metadata of the specified file.\n\nThe `linkAccess` field describes the file link share permission level. There are 5 types of permissions a shared link can have: `"inherit"`, `"view"`, `"edit"`, `"org_view"`, and `"org_edit"`. `"inherit"` is the default permission applied to files created in a team project, and will inherit the project\'s permissions. `"org_view"` and `"org_edit"` restrict the link to org users.\n\nThe `document` attribute contains a Node of type `DOCUMENT`.\n\nThe `components` key contains a mapping from node IDs to component metadata. This is to help you determine which components each instance comes from.\n\nBy default, no vector data is returned. To return vector data, pass the geometry=paths parameter to the endpoint.\nEach node can also inherit properties from applicable styles. The styles key contains a mapping from style IDs to style metadata.\n\nImportant: the nodes map may contain values that are `null`. This may be due to the node id not existing within the specified file.',
    successDescription: 'Response from the GET /v1/files/{file_key}/nodes endpoint.',
  })
  .input(
    v.object({
      file_key: v.string(),
      ids: v.string(),
      version: v.optional(v.string()),
      depth: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      geometry: v.optional(v.string()),
      plugin_data: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the file as it appears in the editor.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ImagesFileKey = os
  .route({
    method: 'GET',
    path: '/v1/images/{file_key}',
    tags: ['Files'],
    summary: 'Render images of file nodes',
    description:
      'Renders images from a file.\n\nIf no error occurs, `"images"` will be populated with a map from node IDs to URLs of the rendered images, and `"status"` will be omitted. The image assets will expire after 30 days. Images up to 32 megapixels can be exported. Any images that are larger will be scaled down.\n\nImportant: the image map may contain values that are `null`. This indicates that rendering of that specific node has failed. This may be due to the node id not existing, or other reasons such has the node having no renderable components. It is guaranteed that any node that was requested for rendering will be represented in this map whether or not the render succeeded.\n\nTo render multiple images from the same file, use the `ids` query parameter to specify multiple node ids.\n\n```\nGET /v1/images/:key?ids=1:2,1:3,1:4\n```\n',
    successDescription: 'Response from the GET /v1/images/{file_key} endpoint.',
  })
  .input(
    v.object({
      file_key: v.string(),
      ids: v.string(),
      version: v.optional(v.string()),
      scale: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0.01, maximum: 4 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0.01),
          v.maxValue(4),
        ),
      ),
      format: v.optional(v.optional(v.picklist(['jpg', 'png', 'svg', 'pdf']), 'png')),
      svg_outline_text: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      svg_include_id: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      svg_include_node_id: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
      svg_simplify_stroke: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      contents_only: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      ),
      use_absolute_bounds: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      err: v.pipe(v.null(), v.description('For successful requests, this value is always `null`.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyImages = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/images',
    tags: ['Files'],
    summary: 'Get image fills',
    description:
      'Returns download links for all images present in image fills in a document. Image fills are how Figma represents any user supplied images. When you drag an image into Figma, we create a rectangle with a single fill that represents the image, and the user is able to transform the rectangle (and properties on the fill) as they wish.\n\nThis endpoint returns a mapping from image references to the URLs at which the images may be download. Image URLs will expire after no more than 14 days. Image references are located in the output of the GET files endpoint under the `imageRef` attribute in a `Paint`.',
    successDescription: 'Response from the GET /v1/files/{file_key}/images endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyMeta = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/meta',
    tags: ['Files'],
    summary: 'Get file metadata',
    description: 'Get file metadata',
    successDescription: 'Response from the GET /v1/files/{file_key}/meta endpoint.',
  })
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
              v.description('The role of the user making the API request in relation to the file.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FilesFileKeyDuplicate = os
  .route({
    method: 'POST',
    path: '/v1/files/{file_key}/duplicate',
    tags: ['Files'],
    summary: 'Duplicate a file',
    description:
      "Duplicates a main file or branch into the specified folder as a new standalone file. The source file and destination folder must belong to the Enterprise plan associated with the private OAuth app. The authenticated user must be able to export the source file, edit the destination folder, and create files of the source editor type.\n\nThe copy uses the source's latest saved checkpoint and may not include recent unsaved changes. This endpoint is available only to Enterprise plans.",
    successDescription: 'Response from the POST /v1/files/{file_key}/duplicate endpoint.',
  })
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
      file_key: v.pipe(v.string(), v.description('The key of the newly created standalone file.')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1Teams = os
  .route({
    method: 'POST',
    path: '/v1/teams',
    tags: ['Teams'],
    summary: 'Create a team',
    description:
      "Creates a team in the Enterprise plan associated with a private OAuth app. The app uses the authenticated user's permissions, and that user becomes the team owner. The request is subject to the same team-creation controls and permissions as team creation in Figma.",
    successDescription: 'Response containing a Team resource.',
  })
  .input(CreateTeamRequestSchema)
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamId = os
  .route({
    method: 'GET',
    path: '/v1/teams/{team_id}',
    tags: ['Teams'],
    summary: 'Get a team',
    description:
      'Returns metadata for a team the caller can access. Private OAuth apps can use this endpoint for Professional, Organization, and Enterprise plans. Plan access tokens can use it for Organization and Enterprise plans.',
    successDescription: 'Response containing a Team resource.',
  })
  .input(v.object({ team_id: v.string() }))
  .output(TeamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamsTeamIdInvites = os
  .route({
    method: 'POST',
    path: '/v1/teams/{team_id}/invites',
    tags: ['Teams'],
    summary: 'Invite users to a team',
    description:
      'Invites users to a team with the requested role. This endpoint is available only to private OAuth apps associated with an Enterprise plan, and the team must belong to that plan. The authenticated user must be allowed to grant the requested role on the team.\n\nEach email address is processed independently. Per-address failures are returned in `errors` with HTTP 200, even if `invites` is empty. Always check `errors` to determine which addresses could not be invited.\n\nExisting team members keep their current role when it is higher than the requested role.',
    successDescription:
      'Response from the POST /v1/teams/{team_id}/invites endpoint. Per-address failures return HTTP 200. Always inspect `errors`; `invites` may be empty.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamIdProjects = os
  .route({
    method: 'GET',
    path: '/v1/teams/{team_id}/projects',
    tags: ['Projects'],
    summary: '[Deprecated] Get projects in a team',
    description:
      'Deprecated in favor of [Get top-level folders in a team](https://developers.figma.com/docs/rest-api/folders-endpoints/). You can use this endpoint to get a list of the top-level Projects (now called "folders") within the specified team. This will only return projects visible to the authenticated user or owner of the developer token. Note: it is not currently possible to programmatically obtain the team id of a user just from a token. To obtain a team id, navigate to a team page of a team you are a part of. The team id will be present in the URL after the word team and before your team name.',
    deprecated: true,
    successDescription: 'Response from the GET /v1/teams/{team_id}/projects endpoint.',
  })
  .input(v.object({ team_id: v.string() }))
  .output(
    v.object({
      name: v.pipe(v.string(), v.description("The team's name.")),
      projects: v.pipe(v.array(ProjectSchema), v.description('An array of projects.')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectIdMeta = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project_id}/meta',
    tags: ['Projects'],
    summary: '[Deprecated] Get project metadata',
    description:
      'Deprecated in favor of [Get folder metadata](https://developers.figma.com/docs/rest-api/folders-endpoints/). Get metadata for a project (now called a "folder").',
    deprecated: true,
    successDescription: 'Response from the GET /v1/projects/{project_id}/meta endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ProjectsProjectIdFiles = os
  .route({
    method: 'GET',
    path: '/v1/projects/{project_id}/files',
    tags: ['Projects'],
    summary: '[Deprecated] Get files in a project',
    description:
      'Deprecated in favor of [Get files in a folder](https://developers.figma.com/docs/rest-api/folders-endpoints/). Get a list of all the Files within the specified project (now called a "folder").',
    deprecated: true,
    successDescription: 'Response from the GET /v1/projects/{project_id}/files endpoint.',
  })
  .input(
    v.object({
      project_id: v.string(),
      branch_data: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      ),
    }),
  )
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1TeamsTeamIdFolders = os
  .route({
    method: 'POST',
    path: '/v1/teams/{team_id}/folders',
    tags: ['Folders'],
    summary: 'Create a folder',
    description:
      'Creates a top-level folder in a team. The team must belong to the Enterprise plan associated with the private OAuth app, and the authenticated user must be allowed to create a folder in the team.',
    successDescription: 'Response containing the created Folder resource.',
  })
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
          v.picklist(['plan_view', 'plan_edit', 'invite_only', 'workspace_view', 'workspace_edit']),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyVersions = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/versions',
    tags: ['Files'],
    summary: 'Get versions of a file',
    description:
      'This endpoint fetches the version history of a file, allowing you to see the progression of a file over time. You can then use this information to render a specific version of the file, via another endpoint.',
    successDescription: 'Response from the GET /v1/files/{file_key}/versions endpoint.',
  })
  .input(
    v.object({
      file_key: v.string(),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.maxValue(50),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
    }),
  )
  .output(
    v.object({
      versions: v.pipe(v.array(VersionSchema), v.description('An array of versions.')),
      pagination: ResponsePaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyComments = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/comments',
    tags: ['Comments'],
    summary: 'Get comments in a file',
    description: 'Gets a list of comments left on the file.',
    successDescription: 'Response from the GET /v1/files/{file_key}/comments endpoint.',
  })
  .input(
    v.object({
      file_key: v.string(),
      as_md: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      ),
    }),
  )
  .output(
    v.object({ comments: v.pipe(v.array(CommentSchema), v.description('An array of comments.')) }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FilesFileKeyComments = os
  .route({
    method: 'POST',
    path: '/v1/files/{file_key}/comments',
    tags: ['Comments'],
    summary: 'Add a comment to a file',
    description: 'Posts a new comment on the file.',
    successDescription: 'Response from the POST /v1/files/{file_key}/comments endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FilesFileKeyCommentsCommentId = os
  .route({
    method: 'DELETE',
    path: '/v1/files/{file_key}/comments/{comment_id}',
    tags: ['Comments'],
    summary: 'Delete a comment',
    description:
      'Deletes a specific comment. Only the person who made the comment is allowed to delete it.',
    successDescription:
      'Response from the DELETE /v1/files/{file_key}/comments/{comment_id} endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyCommentsCommentIdReactions = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/comments/{comment_id}/reactions',
    tags: ['Comment Reactions'],
    summary: 'Get reactions for a comment',
    description: 'Gets a paginated list of reactions left on the comment.',
    successDescription:
      'Response from the GET /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  })
  .input(v.object({ file_key: v.string(), comment_id: v.string(), cursor: v.optional(v.string()) }))
  .output(
    v.object({
      reactions: v.pipe(v.array(ReactionSchema), v.description('An array of reactions.')),
      pagination: ResponsePaginationSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FilesFileKeyCommentsCommentIdReactions = os
  .route({
    method: 'POST',
    path: '/v1/files/{file_key}/comments/{comment_id}/reactions',
    tags: ['Comment Reactions'],
    summary: 'Add a reaction to a comment',
    description: 'Posts a new comment reaction on a file comment.',
    successDescription:
      'Response from the POST /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FilesFileKeyCommentsCommentIdReactions = os
  .route({
    method: 'DELETE',
    path: '/v1/files/{file_key}/comments/{comment_id}/reactions',
    tags: ['Comment Reactions'],
    summary: 'Delete a reaction',
    description:
      'Deletes a specific comment reaction. Only the person who made the reaction is allowed to delete it.',
    successDescription:
      'Response from the DELETE /v1/files/{file_key}/comments/{comment_id}/reactions endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Me = os
  .route({
    method: 'GET',
    path: '/v1/me',
    tags: ['Users'],
    summary: 'Get current user',
    description: 'Returns the user information for the currently authenticated user.',
    successDescription: 'Response from the GET /v1/me endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamIdComponents = os
  .route({
    method: 'GET',
    path: '/v1/teams/{team_id}/components',
    tags: ['Components'],
    summary: 'Get team components',
    description: 'Get a paginated list of published components within a team library.',
    successDescription: 'Response from the GET /v1/teams/{team_id}/components endpoint.',
  })
  .input(
    v.object({
      team_id: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyComponents = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/components',
    tags: ['Components'],
    summary: 'Get file components',
    description: 'Get a list of published components within a file library.',
    successDescription: 'Response from the GET /v1/files/{file_key}/components endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ComponentsKey = os
  .route({
    method: 'GET',
    path: '/v1/components/{key}',
    tags: ['Components'],
    summary: 'Get component',
    description: 'Get metadata on a component by key.',
    successDescription: 'Response from the GET /v1/components/{key} endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamIdComponentSets = os
  .route({
    method: 'GET',
    path: '/v1/teams/{team_id}/component_sets',
    tags: ['Component Sets'],
    summary: 'Get team component sets',
    description: 'Get a paginated list of published component sets within a team library.',
    successDescription: 'Response from the GET /v1/teams/{team_id}/component_sets endpoint.',
  })
  .input(
    v.object({
      team_id: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyComponentSets = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/component_sets',
    tags: ['Component Sets'],
    summary: 'Get file component sets',
    description: 'Get a list of published component sets within a file library.',
    successDescription: 'Response from the GET /v1/files/{file_key}/component_sets endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ComponentSetsKey = os
  .route({
    method: 'GET',
    path: '/v1/component_sets/{key}',
    tags: ['Component Sets'],
    summary: 'Get component set',
    description: 'Get metadata on a published component set by key.',
    successDescription: 'Response from the GET /v1/component_sets/{key} endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1TeamsTeamIdStyles = os
  .route({
    method: 'GET',
    path: '/v1/teams/{team_id}/styles',
    tags: ['Styles'],
    summary: 'Get team styles',
    description: 'Get a paginated list of published styles within a team library.',
    successDescription: 'Response from the GET /v1/teams/{team_id}/styles endpoint.',
  })
  .input(
    v.object({
      team_id: v.string(),
      page_size: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            '30',
          ),
          v.metadata({ default: 30 }),
        ),
      ),
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      before: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyStyles = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/styles',
    tags: ['Styles'],
    summary: 'Get file styles',
    description: 'Get a list of published styles within a file library.',
    successDescription: 'Response from the GET /v1/files/{file_key}/styles endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1StylesKey = os
  .route({
    method: 'GET',
    path: '/v1/styles/{key}',
    tags: ['Styles'],
    summary: 'Get style',
    description: 'Get metadata on a style by key.',
    successDescription: 'Response from the GET /v1/styles/{key} endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1ActivityLogs = os
  .route({
    method: 'GET',
    path: '/v1/activity_logs',
    tags: ['Activity Logs'],
    summary: 'Get activity logs',
    description: 'Returns a list of activity log events',
    successDescription: 'Response from the GET /v1/activity_logs endpoint.',
  })
  .input(
    v.object({
      events: v.optional(v.string()),
      start_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      end_time: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'asc')),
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
            next_page: v.pipe(v.boolean(), v.description('Whether there is a next page of events')),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DeveloperLogs = os
  .route({
    method: 'POST',
    path: '/v1/developer_logs',
    tags: ['Developer Logs'],
    summary: 'Get developer logs',
    description:
      'Returns a list of developer log entries for REST API and MCP server requests made within the organization. This endpoint requires a plan access token with the `org:developer_log_read` scope.',
    successDescription: 'Response from the POST /v1/developer_logs endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AiUsageDaily = os
  .route({
    method: 'GET',
    path: '/v1/ai_usage/daily',
    tags: ['AI Usage'],
    summary: 'Get daily AI credit usage',
    description:
      'Returns per-user, per-day AI credit usage for the plan associated with the calling token. This endpoint requires a plan access token with the `org:ai_metering_usage_read` scope.',
    successDescription: 'Response from the GET /v1/ai_usage/daily endpoint.',
  })
  .input(
    v.object({
      start_date: v.string(),
      end_date: v.string(),
      user_email: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Payments = os
  .route({
    method: 'GET',
    path: '/v1/payments',
    tags: ['Payments'],
    summary: 'Get payments',
    description:
      "There are two methods to query for a user's payment information on a plugin, widget, or Community file. The first method, using plugin payment tokens, is typically used when making queries from a plugin's or widget's code. The second method, providing a user ID and resource ID, is typically used when making queries from anywhere else.\n\nNote that you can only query for resources that you own. In most cases, this means that you can only query resources that you originally created.",
    successDescription: 'Response from the GET /v1/payments endpoint.',
  })
  .input(
    v.object({
      plugin_payment_token: v.optional(v.string()),
      user_id: v.optional(v.string()),
      community_file_id: v.optional(v.string()),
      plugin_id: v.optional(v.string()),
      widget_id: v.optional(v.string()),
    }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyVariablesLocal = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/variables/local',
    tags: ['Variables'],
    summary: 'Get local variables',
    description:
      '**This API is available to full members of Enterprise orgs.**\n\nThe `GET /v1/files/:file_key/variables/local` endpoint lets you enumerate local variables created in the file and remote variables used in the file. Remote variables are referenced by their `subscribed_id`.\n\nAs a part of the Variables related API additions, the `GET /v1/files/:file_key` endpoint now returns a `boundVariables` property, containing the `variableId` of the bound variable. The `GET /v1/files/:file_key/variables/local` endpoint can be used to get the full variable or variable collection object.\n\nNote that `GET /v1/files/:file_key/variables/published` does not return modes. Instead, you will need to use the `GET /v1/files/:file_key/variables/local` endpoint, in the same file, to examine the mode values.\n        ',
    successDescription: 'Response from the GET /v1/files/{file_key}/variables/local endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyVariablesPublished = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/variables/published',
    tags: ['Variables'],
    summary: 'Get published variables',
    description:
      '**This API is available to full members of Enterprise orgs.**\n\nThe `GET /v1/files/:file_key/variables/published` endpoint returns the variables that are published from the given file.\n\nThe response for this endpoint contains some key differences compared to the `GET /v1/files/:file_key/variables/local` endpoint:\n\n- Each variable and variable collection contains a `subscribed_id`.\n- Modes are omitted for published variable collections\n\nPublished variables have two ids: an id that is assigned in the file where it is created (`id`), and an id that is used by subscribing files (`subscribed_id`). The `id` and `key` are stable over the lifetime of the variable. The `subscribed_id` changes every time the variable is modified and published. The same is true for variable collections.\n\nThe `updatedAt` fields are ISO 8601 timestamps that indicate the last time that a change to a variable was published. For variable collections, this timestamp will change any time a variable in the collection is changed.',
    successDescription: 'Response from the GET /v1/files/{file_key}/variables/published endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1FilesFileKeyVariables = os
  .route({
    method: 'POST',
    path: '/v1/files/{file_key}/variables',
    tags: ['Variables'],
    summary: 'Create/modify/delete variables',
    description:
      '**This API is available to full members of Enterprise orgs with Editor seats.**\n\nThe `POST /v1/files/:file_key/variables` endpoint lets you bulk create, update, and delete variables and variable collections.\n\nThe request body supports the following 4 top-level arrays. Changes from these arrays will be applied in the below order, and within each array, by array order.\n\n- **variableCollections**: For creating, updating, and deleting variable collections\n- **variableModes**: For creating, updating, and deleting modes within variable collections\n  - Each collection can have a maximum of 40 modes\n  - Mode names cannot be longer than 40 characters\n- **variables**: For creating, updating, and deleting variables\n  - Each collection can have a maximum of 5000 variables\n  - Variable names must be unique within a collection and cannot contain certain special characters such as `.{}`\n- **variableModeValues**: For setting a variable value under a specific mode.\n  - When setting aliases, a variable cannot be aliased to itself or form an alias cycle\n  - Color variables can use a composed color value with `color` and `opacity` fields. At least one field must be a variable alias.\n\nTemporary ids can be used to reference an object later in the same POST request body. They can be used at create time in the `id` property of variable collections, modes, variables, and in the `initialModeId` property of variable collections. They are scoped to a single request body, and must be unique within the body. The mapping of temporary ids to real ids is returned in the response.\n\nThis endpoint has the following key behaviors:\n\n- The request body must be 4MB or less.\n- Must include an `action` property for collections, modes, and variables to tell the API whether to create, update, or delete the object.\n- When creating a collection, mode, or variable, you can include a temporary `id` that can be referenced in dependent objects in the same request. For example, you can create a new collection with the id `"my_new_collection"`. You can then set `variableCollectionId` to `"my_new_collection"` in new modes or variables. Temporary ids must be unique in the request body.\n- New collections always come with one mode. You can reference this mode by setting `initialModeId` to a temporary id in the request body. This is useful if you want to set values for variables in the mode in the `variableModeValues` array.\n  - The `tempIdToRealId` array returns a mapping of the temporary ids in the request, to the real ids of the newly created objects.\n- When adding new modes or variables, default variable values will be applied, consistent with what happens in the UI.\n- Everything to be created, updated, and deleted in the request body is treated as one atomic operation. If there is any validation failure, you will get a 400 status code response, and no changes will be persisted.\n- You will not be able to update remote variables or variable collections. You can only update variables in the file where they were originally created.',
    successDescription: 'Response from the POST /v1/files/{file_key}/variables endpoint.',
  })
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
          v.description('For creating, updating, and deleting modes within variable collections.'),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1FilesFileKeyDevResources = os
  .route({
    method: 'GET',
    path: '/v1/files/{file_key}/dev_resources',
    tags: ['Dev Resources'],
    summary: 'Get dev resources',
    description: 'Get dev resources in a file',
    successDescription: 'Response from the GET /v1/files/{file_key}/dev_resources endpoint.',
  })
  .input(v.object({ file_key: v.string(), node_ids: v.optional(v.string()) }))
  .output(
    v.object({
      dev_resources: v.pipe(
        v.array(DevResourceSchema),
        v.description('An array of dev resources.'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1DevResources = os
  .route({
    method: 'POST',
    path: '/v1/dev_resources',
    tags: ['Dev Resources'],
    summary: 'Create dev resources',
    description:
      'Bulk create dev resources across multiple files.\nDev resources that are successfully created will show up in the links_created array in the response.\n\nIf there are any dev resources that cannot be created, you may still get a 200 response. These resources will show up in the errors array. Some reasons a dev resource cannot be created include:\n\n- Resource points to a `file_key` that cannot be found.\n- The node already has the maximum of 10 dev resources.\n- Another dev resource for the node has the same url.',
    successDescription: 'Response from the POST /v1/dev_resources endpoint.',
  })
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
              file_key: v.optional(v.pipe(v.nullable(v.string()), v.description('The file key.'))),
              node_id: v.optional(v.pipe(v.nullable(v.string()), v.description('The node id.'))),
              error: v.pipe(v.string(), v.description('The error message.')),
            }),
          ),
          v.description('An array of errors.'),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1DevResources = os
  .route({
    method: 'PUT',
    path: '/v1/dev_resources',
    tags: ['Dev Resources'],
    summary: 'Update dev resources',
    description:
      'Bulk update dev resources across multiple files.\n\nIds for dev resources that are successfully updated will show up in the `links_updated` array in the response.\n\nIf there are any dev resources that cannot be updated, you may still get a 200 response. These resources will show up in the `errors` array.',
    successDescription: 'Response from the PUT /v1/dev_resources endpoint.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1FilesFileKeyDevResourcesDevResourceId = os
  .route({
    method: 'DELETE',
    path: '/v1/files/{file_key}/dev_resources/{dev_resource_id}',
    tags: ['Dev Resources'],
    summary: 'Delete dev resource',
    description: 'Delete a dev resource from a file',
    successDescription:
      'Response from the DELETE /v1/files/{file_key}/dev_resources/{dev_resource_id} endpoint.',
  })
  .input(v.object({ file_key: v.string(), dev_resource_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyComponentActions = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/component/actions',
    tags: ['Library Analytics'],
    summary: 'Get library analytics component action data.',
    description:
      'Returns a list of library analytics component actions data broken down by the requested dimension.',
    successDescription:
      'Response from the GET /v1/analytics/libraries/{file_key}/component/actions.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyComponentUsages = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/component/usages',
    tags: ['Library Analytics'],
    summary: 'Get library analytics component usage data.',
    description:
      'Returns a list of library analytics component usage data broken down by the requested dimension.',
    successDescription:
      'Response from the PUT /v1/analytics/libraries/{file_key}/component/usages.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyStyleActions = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/style/actions',
    tags: ['Library Analytics'],
    summary: 'Get library analytics style action data.',
    description:
      'Returns a list of library analytics style actions data broken down by the requested dimension.',
    successDescription: 'Response from the GET /v1/analytics/libraries/{file_key}/style/actions.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyStyleUsages = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/style/usages',
    tags: ['Library Analytics'],
    summary: 'Get library analytics style usage data.',
    description:
      'Returns a list of library analytics style usage data broken down by the requested dimension.',
    successDescription: 'Response from the PUT /v1/analytics/libraries/{file_key}/style/usages.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyVariableActions = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/variable/actions',
    tags: ['Library Analytics'],
    summary: 'Get library analytics variable action data.',
    description:
      'Returns a list of library analytics variable actions data broken down by the requested dimension.',
    successDescription:
      'Response from the GET /v1/analytics/libraries/{file_key}/variable/actions.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AnalyticsLibrariesFileKeyVariableUsages = os
  .route({
    method: 'GET',
    path: '/v1/analytics/libraries/{file_key}/variable/usages',
    tags: ['Library Analytics'],
    summary: 'Get library analytics variable usage data.',
    description:
      'Returns a list of library analytics variable usage data broken down by the requested dimension.',
    successDescription: 'Response from the PUT /v1/analytics/libraries/{file_key}/variable/usages.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1Oembed = os
  .route({
    method: 'GET',
    path: '/v1/oembed',
    tags: ['oEmbed'],
    summary: 'Get oEmbed data',
    description:
      'Returns oEmbed data for a Figma file or published Make site URL, following the [oEmbed specification](https://oembed.com/).',
    successDescription: 'Response from the GET /v1/oembed endpoint.',
  })
  .input(
    v.object({
      url: v.string(),
      maxwidth: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '800',
          ),
          v.metadata({ default: 800 }),
        ),
      ),
      maxheight: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '450',
          ),
          v.metadata({ default: 450 }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      version: v.pipe(v.string(), v.description('The oEmbed specification version. Always "1.0".')),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
