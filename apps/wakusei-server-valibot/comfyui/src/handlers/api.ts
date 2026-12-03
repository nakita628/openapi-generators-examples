import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssetCreatedSchema,
  AssetSchema,
  AssetTagHistogramResponseSchema,
  AssetUpdatedSchema,
  ChurnkeyAuthResponseSchema,
  CreateWorkflowRequestSchema,
  FeedbackRequestSchema,
  FeedbackResponseSchema,
  GetUserDataResponseFullSchema,
  GlobalSubgraphDataSchema,
  GlobalSubgraphInfoSchema,
  HistoryDetailResponseSchema,
  HistoryManageRequestSchema,
  HistoryResponseSchema,
  JobAssetsResponseSchema,
  JobCancelResponseSchema,
  JobDetailResponseSchema,
  JobStatusResponseSchema,
  JobsCancelRequestSchema,
  JobsCancelResponseSchema,
  JobsListResponseSchema,
  ListAssetsResponseSchema,
  ListTagsResponseSchema,
  ModelFileSchema,
  ModelFolderSchema,
  NodeInfoSchema,
  PromptInfoSchema,
  PromptRequestSchema,
  PromptResponseSchema,
  PublishedWorkflowDetailSchema,
  QueueInfoSchema,
  QueueManageRequestSchema,
  QueueManageResponseSchema,
  SystemStatsResponseSchema,
  TagsModificationResponseSchema,
  TaskResponseSchema,
  TasksListResponseSchema,
  UserDataResponseFullSchema,
  UserResponseSchema,
  WorkflowListResponseSchema,
  WorkflowPublishInfoSchema,
  WorkflowResponseSchema,
  WorkflowVersionContentResponseSchema,
  WorkflowVersionResponseSchema,
} from '../components'

export const getApiAssets = os
  .route({
    method: 'GET',
    path: '/api/assets',
    tags: ['file'],
    summary: 'List user assets',
    description:
      'Retrieves a paginated list of assets belonging to the authenticated user.\nSupports filtering by tags, name, metadata, and sorting options.\n',
    successDescription: 'Success - Assets returned',
  })
  .input(
    v.object({
      include_tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude_tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_all: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_any: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_none: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name_contains: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      sort: v.optional(
        v.optional(
          v.picklist(['name', 'created_at', 'updated_at', 'size', 'last_access_time']),
          'created_at',
        ),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      include_public: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
      hash: v.optional(v.string()),
      after: v.optional(v.string()),
    }),
  )
  .output(ListAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssets = os
  .route({
    method: 'POST',
    path: '/api/assets',
    tags: ['file'],
    summary: 'Create a new asset',
    description:
      'Creates a new asset from a direct file upload (multipart/form-data) with associated metadata.\n\nIf an asset with the same hash already exists, returns the existing asset.\n',
    successDescription:
      'Asset already existed for this user (deduplicated by content hash); the\nexisting asset is returned with created_new=false.\n',
  })
  .output(AssetCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsId = os
  .route({
    method: 'GET',
    path: '/api/assets/{id}',
    tags: ['file'],
    summary: 'Get asset details',
    description: 'Retrieves detailed information about a specific asset',
    successDescription: 'Asset details retrieved successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(AssetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAssetsId = os
  .route({
    method: 'PUT',
    path: '/api/assets/{id}',
    tags: ['file'],
    summary: 'Update asset metadata',
    description:
      "Updates an asset's metadata. At least one field must be provided.\nOnly name, mime_type, preview_id, and user_metadata can be updated.\nFor tag management, use POST (add) and DELETE (remove) /api/assets/{id}/tags.\n",
    successDescription: 'Asset updated successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      mime_type: v.optional(v.pipe(v.string(), v.description('Updated MIME type of the asset'))),
      name: v.optional(v.pipe(v.string(), v.description('New display name for the asset'))),
      preview_id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Updated preview asset ID'),
        ),
      ),
      user_metadata: v.optional(v.pipe(v.any(), v.description('Updated custom metadata'))),
    }),
  )
  .output(AssetUpdatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAssetsId = os
  .route({
    method: 'DELETE',
    path: '/api/assets/{id}',
    tags: ['file'],
    summary: 'Delete asset',
    description: 'Deletes the asset record.',
    successStatus: 204,
    successDescription: 'Asset record deleted successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsIdContent = os
  .route({
    method: 'GET',
    path: '/api/assets/{id}/content',
    tags: ['file'],
    summary: 'Get asset content',
    description:
      'Returns the binary content of an asset by ID.\n\nThe contract is the same across runtimes — "GET this path and you\nreceive the asset\'s bytes" — but the mechanism differs:\n- **Local ComfyUI** streams the bytes directly (`200`,\n  `application/octet-stream`).\n- **Cloud** does not proxy large files; it responds `302` with a\n  `Location` redirect to a short-lived signed storage URL. Clients that\n  follow redirects (browsers, `fetch`/XHR, `<img>`/`<video>`) receive\n  the bytes transparently.\n\nPrefer this over the filename-addressed `/api/view` when you have an\nasset ID.\n',
    successDescription: 'Asset content stream (local runtime streams the bytes directly)',
  })
  .input(
    v.object({
      id: v.string(),
      disposition: v.optional(v.optional(v.picklist(['inline', 'attachment']), 'attachment')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsIdTags = os
  .route({
    method: 'POST',
    path: '/api/assets/{id}/tags',
    tags: ['file'],
    summary: 'Add tags to asset',
    description: 'Adds one or more tags to an existing asset',
    successDescription: 'Tags added successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tags: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('Tags to add to the asset'),
      ),
    }),
  )
  .output(TagsModificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAssetsIdTags = os
  .route({
    method: 'DELETE',
    path: '/api/assets/{id}/tags',
    tags: ['file'],
    summary: 'Remove tags from asset',
    description: 'Removes one or more tags from an existing asset',
    successDescription: 'Tags removed successfully',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      tags: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description('Tags to remove from the asset'),
      ),
    }),
  )
  .output(TagsModificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsFromHash = os
  .route({
    method: 'POST',
    path: '/api/assets/from-hash',
    tags: ['file'],
    summary: 'Create asset reference from existing hash',
    description:
      "Creates a new asset reference using an existing asset's hash.\nThis avoids re-uploading the file content when the asset already exists in storage.\nThe user can provide their own metadata and tags for the reference.\n",
    successDescription:
      'Asset reference already existed for this user (deduplicated by content\nhash); the existing asset is returned with created_new=false.\n',
  })
  .input(
    v.object({
      hash: v.pipe(
        v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
        v.description('Blake3 content hash of the existing asset (blake3: prefix)'),
      ),
      mime_type: v.optional(
        v.pipe(
          v.string(),
          v.description('MIME type of the asset (e.g., "image/png", "video/mp4")'),
        ),
      ),
      name: v.optional(
        v.pipe(v.string(), v.description('Display name for the asset reference (optional)')),
      ),
      tags: v.pipe(
        v.pipe(v.array(v.string()), v.minLength(1)),
        v.description(
          'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
        ),
      ),
      user_metadata: v.optional(
        v.pipe(v.any(), v.description('Custom metadata for this asset reference')),
      ),
    }),
  )
  .output(AssetCreatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsPrune = os
  .route({
    method: 'POST',
    path: '/api/assets/prune',
    summary: 'Mark assets whose backing files no longer exist on disk',
    description:
      'Starts a background job that removes asset entries whose underlying content no longer exists on disk.',
    successDescription: 'Prune result',
  })
  .output(
    v.partial(
      v.object({
        marked: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of assets marked as missing'),
        ),
        status: v.pipe(
          v.string(),
          v.description(
            '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
          ),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsSeed = os
  .route({
    method: 'POST',
    path: '/api/assets/seed',
    summary: 'Trigger asset scan/seed from filesystem',
    description:
      'Starts a background job that scans configured directories and registers assets not yet in the asset database.',
    successDescription: 'Seed started',
  })
  .input(
    v.partial(
      v.object({
        roots: v.pipe(
          v.array(v.string()),
          v.description('Root folder paths to scan (if omitted, scans all)'),
        ),
      }),
    ),
  )
  .output(v.partial(v.object({ status: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsSeedCancel = os
  .route({
    method: 'POST',
    path: '/api/assets/seed/cancel',
    summary: 'Cancel an in-progress asset scan',
    description: 'Requests cancellation of the currently-running asset seed job.',
    successDescription: 'Scan cancelled',
  })
  .output(v.partial(v.object({ status: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsSeedStatus = os
  .route({
    method: 'GET',
    path: '/api/assets/seed/status',
    summary: 'Get asset scan progress',
    description: 'Returns progress/status of the most recent asset seed job.',
    successDescription: 'Scan progress',
  })
  .output(
    v.pipe(v.any(), v.description('Scan progress details (files scanned, total, status, etc.)')),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsTagsRefine = os
  .route({
    method: 'GET',
    path: '/api/assets/tags/refine',
    tags: ['file'],
    summary: 'Get tag histogram for filtered assets',
    description:
      'Returns a histogram of tags appearing on assets matching the given filters.\nUseful for refining asset searches by showing available tags and their counts.\nOnly returns tags with non-zero counts (tags that exist on matching assets).\n',
    successDescription: 'Success - Tag histogram returned',
  })
  .input(
    v.object({
      include_tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      exclude_tags: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_all: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_any: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      tags_none: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      name_contains: v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      include_public: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(AssetTagHistogramResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillingChurnkeyAuth = os
  .route({
    method: 'GET',
    path: '/api/billing/churnkey/auth',
    tags: ['billing'],
    summary: 'Get Churnkey HMAC auth credentials',
    description:
      'Returns the Stripe customer identifier and a server-signed\nHMAC-SHA256 of the customer ID, used to launch the Churnkey-hosted\ncancellation flow embed.\n',
    successDescription: 'Success',
  })
  .output(ChurnkeyAuthResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDefaultWorkflow = os
  .route({
    method: 'GET',
    path: '/api/default_workflow',
    tags: ['workflow'],
    summary: 'Get the default workflow',
    description: 'Returns the workflow the frontend loads when no other workflow is open.',
    successDescription: 'Default workflow JSON',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDeployBundle = os
  .route({
    method: 'POST',
    path: '/api/deploy/bundle',
    summary: 'Upload this installation to Cloud as an import bundle',
    description:
      "On explicit user action, collects this installation's snapshot (comfyui-desktop-2-snapshot) and installed model list, sends them with the optional workflow and name to comfy-builder's POST /v1/import-bundles, and returns the Create a Build wizard link that opens it. The caller's credential is forwarded verbatim and never stored; exactly one of a Bearer Authorization header or an X-API-Key header must be sent. Never available under --offline.",
    successDescription: 'Bundle stored on comfy-builder',
  })
  .input(
    v.pipe(
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(200))),
            v.description('Optional label for the bundle.'),
          ),
          workflow: v.pipe(
            v.nullable(v.any()),
            v.description('The workflow open in ComfyUI, sent as is.'),
          ),
        }),
      ),
      v.description('A JSON object; `{}` is valid. Null members count as absent.'),
    ),
  )
  .output(
    v.object({
      bundle_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the bundle stops being readable (24 hours after creation).'),
      ),
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description(
          'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
        ),
      ),
      workspace_id: v.pipe(
        v.string(),
        v.description("The workspace the bundle belongs to (the credential's)."),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDeploySummary = os
  .route({
    method: 'GET',
    path: '/api/deploy/summary',
    summary: 'Count what a Deploy to Cloud bundle would carry',
    description:
      'Counts the custom nodes and model files this local installation would send in an import bundle, so the UI can describe the upload before the user confirms it. Local reads only; makes no network request.',
    successDescription: 'Counts of what the bundle would include',
  })
  .output(
    v.object({
      custom_nodes: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Custom node packages found in the custom_nodes folders'),
      ),
      models: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Model files found across the model folders'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEmbeddings = os
  .route({
    method: 'GET',
    path: '/api/embeddings',
    summary: 'List available embedding names',
    description: 'Returns the list of text-encoder embeddings available on disk.',
    successDescription: 'Embedding names',
  })
  .output(v.array(v.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiExperimentModels = os
  .route({
    method: 'GET',
    path: '/api/experiment/models',
    tags: ['file'],
    summary: 'Get available model folders',
    description:
      "Returns a list of model folders available in the system.\nThis is an experimental endpoint that replaces the legacy /models endpoint.\nEach folder's name is the identifier to pass to /api/experiment/models/{folder}.\nThe folder vocabulary is resolved per request from the caller's identity: where the\nmodel_type migration is active for that caller the names are model_type folder_names\n(e.g. `ultralytics_bbox`), and a folder with no folder_name mapping is returned by its\ndirectory path. An authenticated response can therefore differ from an anonymous one.\n",
    successDescription: 'Success - List of model folders',
  })
  .output(v.array(ModelFolderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiExperimentModelsFolder = os
  .route({
    method: 'GET',
    path: '/api/experiment/models/{folder}',
    tags: ['file'],
    summary: 'Get models in a specific folder',
    description:
      "Returns a list of models available in the specified folder.\nThis is an experimental endpoint that provides enhanced model information.\nAccepted folder identifiers are those returned by /api/experiment/models for the same\ncaller. That vocabulary is request-scoped, so list folders and fetch a folder's models\nwith the same credentials — a name obtained anonymously may not resolve when\nauthenticated, and vice versa.\n",
    successDescription: 'Success - List of models in the folder',
  })
  .input(v.object({ folder: v.pipe(v.string(), v.metadata({ examples: ['checkpoints'] })) }))
  .output(v.array(ModelFileSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiExtensions = os
  .route({
    method: 'GET',
    path: '/api/extensions',
    tags: ['node'],
    summary: 'List custom node JS extensions',
    description:
      'Returns the list of custom node web extension JS files available for\nloading by the ComfyUI frontend. Paths are relative to the web root\n(e.g. `/extensions/VHS.core.js`).\n',
    successDescription: 'JSON array of extension file paths',
  })
  .output(
    v.pipe(
      v.array(v.string()),
      v.description('URL paths (relative to web root) of available extension JS files'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeatures = os
  .route({
    method: 'GET',
    path: '/api/features',
    tags: ['node'],
    summary: 'Get server feature flags',
    description: "Returns the server's feature capabilities",
    successDescription: 'Success',
  })
  .output(
    v.partial(
      v.looseObject({
        agent: v.pipe(
          v.object({
            reason: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
                ),
              ),
            ),
            state: v.picklist(['starting', 'ready', 'failed']),
          }),
          v.description(
            'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
          ),
        ),
        deploy_to_cloud: v.pipe(
          v.boolean(),
          v.description(
            'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
          ),
        ),
        free_tier_balance: v.pipe(
          v.object({
            allowance: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total free jobs granted for the current period'),
            ),
            remaining: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Free jobs remaining (allowance - used, floored at 0)'),
            ),
            used: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Free jobs consumed so far'),
            ),
          }),
          v.description(
            'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
          ),
        ),
        max_upload_size: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Maximum upload size in bytes'),
        ),
        server_boot_id: v.pipe(
          v.string(),
          v.description(
            'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
          ),
        ),
        supports_preview_metadata: v.pipe(
          v.boolean(),
          v.description('Whether the server supports preview metadata'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFeedback = os
  .route({
    method: 'POST',
    path: '/api/feedback',
    tags: ['feedback'],
    summary: 'Submit user feedback',
    description: 'Submit feedback about the ComfyUI service',
    successStatus: 201,
    successDescription: 'Feedback submitted successfully',
  })
  .input(FeedbackRequestSchema)
  .output(FeedbackResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFilesMaskLayers = os
  .route({
    method: 'GET',
    path: '/api/files/mask-layers',
    tags: ['file'],
    summary: 'Get related mask layer files',
    description:
      'Given a mask file (any of the 4 layers), returns all related mask layer files.\nThis is used by the mask editor to load the paint, mask, and painted layers\nwhen reopening a previously edited mask.\n',
    successDescription: 'Success - Related mask layers returned',
  })
  .input(v.object({ filename: v.pipe(v.string(), v.metadata({ examples: ['abc123def456.png'] })) }))
  .output(
    v.partial(
      v.object({
        mask: v.pipe(v.nullable(v.string()), v.description('Filename of the mask layer')),
        paint: v.pipe(v.nullable(v.string()), v.description('Filename of the paint strokes layer')),
        painted: v.pipe(
          v.nullable(v.string()),
          v.description('Filename of the painted image layer'),
        ),
        painted_masked: v.pipe(
          v.nullable(v.string()),
          v.description('Filename of the final composite layer'),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiFree = os
  .route({
    method: 'POST',
    path: '/api/free',
    summary: 'Free GPU memory and/or unload models',
    description: 'Frees GPU memory by unloading models and/or freeing the resident model cache.',
    successDescription: 'Memory freed',
  })
  .input(
    v.partial(
      v.object({
        free_memory: v.pipe(
          v.boolean(),
          v.description('Run garbage collection and free cached memory'),
        ),
        unload_models: v.pipe(v.boolean(), v.description('Unload all models from VRAM/RAM')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGlobalSubgraphs = os
  .route({
    method: 'GET',
    path: '/api/global_subgraphs',
    tags: ['workflow'],
    summary: 'Get available subgraph blueprints',
    description:
      'Returns a list of globally available subgraph blueprints.\nThese are pre-built workflow components that can be used as nodes.\nThe data field contains a promise that resolves to the full subgraph JSON.\n',
    successDescription: 'Success - Map of subgraph IDs to their metadata',
  })
  .output(v.record(v.string(), GlobalSubgraphInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiGlobalSubgraphsId = os
  .route({
    method: 'GET',
    path: '/api/global_subgraphs/{id}',
    tags: ['workflow'],
    summary: 'Get a specific subgraph blueprint',
    description: 'Returns the full data for a specific subgraph blueprint by ID',
    successDescription: 'Success - Full subgraph data',
  })
  .input(v.object({ id: v.string() }))
  .output(GlobalSubgraphDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiHistory = os
  .route({
    method: 'POST',
    path: '/api/history',
    tags: ['workflow'],
    summary: 'Manage execution history',
    description:
      '**Deprecated.** Superseded by the job-management endpoints under\n`/api/jobs`. Planned for removal no earlier than a future major\nrelease; sunset timeline TBD.\n\nClear all history for the authenticated user or delete specific job IDs.\nSupports clearing all history or deleting specific job IDs.\n',
    deprecated: true,
    successDescription: 'Success - History management operation completed',
  })
  .input(HistoryManageRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHistoryV2 = os
  .route({
    method: 'GET',
    path: '/api/history_v2',
    tags: ['workflow'],
    summary: 'Get execution history (v2)',
    description:
      '**Deprecated.** Superseded by `GET /api/jobs`, which returns the same\nexecution records in a paginated, filterable format. Planned for removal\nno earlier than a future major release; sunset timeline TBD.\n\nRetrieve execution history for the authenticated user with pagination support.\nReturns a lightweight history format with filtered prompt data (workflow removed from extra_pnginfo).\n',
    deprecated: true,
    successDescription: 'Success - Execution history retrieved',
  })
  .input(
    v.object({
      max_items: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(HistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiHistoryV2PromptId = os
  .route({
    method: 'GET',
    path: '/api/history_v2/{prompt_id}',
    tags: ['workflow'],
    summary: 'Get history for specific prompt',
    description:
      '**Deprecated.** Superseded by `GET /api/jobs/{job_id}`, which returns\nthe same execution record. Planned for removal no earlier than a future\nmajor release; sunset timeline TBD.\n\nRetrieve detailed execution history for a specific prompt ID.\nReturns full history data including complete prompt information.\n',
    deprecated: true,
    successDescription: 'Success - History for prompt retrieved',
  })
  .input(v.object({ prompt_id: v.string() }))
  .output(HistoryDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiI18n = os
  .route({
    method: 'GET',
    path: '/api/i18n',
    summary: 'Get internationalisation translation strings',
    description: 'Returns translation file URLs contributed by custom nodes, keyed by locale.',
    successDescription: 'Translation map',
  })
  .output(v.pipe(v.any(), v.description('Nested map of locale to translation key-value pairs')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInterrupt = os
  .route({
    method: 'POST',
    path: '/api/interrupt',
    tags: ['queue'],
    summary: 'Interrupt the first active job',
    description:
      'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/{job_id}/cancel for a single job, or\nPOST /api/jobs/cancel to cancel jobs by ID.\n\nCancels the first active job for the authenticated user (the currently\nrunning job if there is one, otherwise the next pending job). Takes no\nbody and cannot target a specific job — use the jobs-namespace endpoints\nfor that.\n',
    deprecated: true,
    successDescription: 'Success - first active job cancelled, or no active job found',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobJobIdStatus = os
  .route({
    method: 'GET',
    path: '/api/job/{job_id}/status',
    tags: ['job'],
    summary: 'Get job status (deprecated)',
    description:
      '**Deprecated.** Superseded by `GET /api/jobs/{job_id}` (plural path).\nClients should migrate; the endpoint is retained for backward\ncompatibility but will be removed in a future release.\n',
    deprecated: true,
    successDescription: 'Success - Job status returned',
  })
  .input(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(JobStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobs = os
  .route({
    method: 'GET',
    path: '/api/jobs',
    tags: ['workflow'],
    summary: 'List jobs with pagination and filtering',
    description:
      'Retrieve a paginated list of jobs for the authenticated user.\nReturns lightweight job data optimized for list views.\nWorkflow and full outputs are excluded to reduce payload size.\n',
    successDescription: 'Success - Jobs retrieved',
  })
  .input(
    v.object({
      status: v.optional(v.string()),
      workflow_id: v.optional(v.string()),
      output_type: v.optional(v.picklist(['image', 'video', 'audio', '3d'])),
      sort_by: v.optional(v.optional(v.picklist(['create_time', 'execution_time']), 'create_time')),
      sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      after: v.optional(v.string()),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
    }),
  )
  .output(JobsListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsJobId = os
  .route({
    method: 'GET',
    path: '/api/jobs/{job_id}',
    tags: ['workflow'],
    summary: 'Get full job details',
    description:
      'Retrieve complete details for a specific job including workflow and outputs.\nUsed for detail views, workflow re-execution, and debugging.\n',
    successDescription: 'Success - Job details retrieved',
  })
  .input(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      short_link: v.optional(v.picklist(['ephemeral_tool_chain', 'default'])),
    }),
  )
  .output(JobDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiJobsJobIdAssets = os
  .route({
    method: 'GET',
    path: '/api/jobs/{job_id}/assets',
    tags: ['workflow'],
    summary: "List a job's output assets",
    description:
      "Retrieve a paginated list of the assets produced by a specific job,\nenriched with the per-output node context (`node_id`, `output_key`,\n`output_index`) correlated from the job's execution outputs by content\nhash. Unlike `GET /api/assets?job_ids={id}`, this endpoint is scoped to a\nsingle job and carries node-level placement, making it suited to job\noutput views rather than the general asset browser. Returns an empty\n`assets` array for jobs that produced no assets.\n",
    successDescription: 'Success - Job assets returned',
  })
  .input(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
    }),
  )
  .output(JobAssetsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsJobIdCancel = os
  .route({
    method: 'POST',
    path: '/api/jobs/{job_id}/cancel',
    tags: ['workflow'],
    summary: 'Cancel a job',
    description:
      'Cancel a specific job for the authenticated user.\n\nIdempotent: a job that is already in a terminal state (completed, failed,\ncancelled) or already cancelling is treated as a successful no-op and\nreturns 200. Only truly missing or cross-user jobs return 404.\n',
    successDescription: 'Success - Cancel request accepted (or job was already terminal)',
  })
  .input(
    v.object({
      job_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(JobCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiJobsCancel = os
  .route({
    method: 'POST',
    path: '/api/jobs/cancel',
    tags: ['workflow'],
    summary: 'Cancel multiple jobs',
    description:
      'Cancel one or more jobs for the authenticated user in a single request.\n\nState-agnostic: cancels both pending and running jobs (both transition to\nthe cancelled state via the same mechanism as the single-job endpoint).\n\nIdempotent per job: a job already in a terminal or cancelling state is a\nno-op and simply will not appear in the returned `cancelled` list.\n\nFail-fast on unknown IDs: if any provided job ID does not exist for this\nuser, the request returns 404 and no jobs are cancelled. This surfaces\nbad IDs to the caller rather than silently dropping them.\n\nThis is the canonical batch-cancel endpoint. The delete operation on\nPOST /api/queue is deprecated in favour of this.\n',
    successDescription: 'Success - cancel requests dispatched (or jobs were already terminal)',
  })
  .input(JobsCancelRequestSchema)
  .output(JobsCancelResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiNodeReplacements = os
  .route({
    method: 'GET',
    path: '/api/node_replacements',
    tags: ['node'],
    summary: 'Get node replacement mappings',
    description:
      'Returns mappings of unsupported node class names to their cloud-installed replacements.\nUsed by the frontend to offer "Quick Fix" when a workflow contains missing nodes.\n',
    successDescription: 'Success - Node replacement mappings',
  })
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiObjectInfo = os
  .route({
    method: 'GET',
    path: '/api/object_info',
    tags: ['node'],
    summary: 'Get all node information',
    description: 'Returns information about all available nodes',
    successDescription: 'Success',
  })
  .output(v.record(v.string(), NodeInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrompt = os
  .route({
    method: 'GET',
    path: '/api/prompt',
    tags: ['workflow'],
    summary: 'Get information about current prompt execution',
    description: 'Returns information about the current prompt in the execution queue',
    successDescription: 'Success',
  })
  .output(PromptInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPrompt = os
  .route({
    method: 'POST',
    path: '/api/prompt',
    tags: ['workflow'],
    summary: 'Submit a workflow for execution',
    description:
      'Submit a workflow to be executed by the backend.\nThe workflow is a JSON object describing the nodes and their connections.\n',
    successDescription: 'Success - Prompt accepted',
  })
  .input(PromptRequestSchema)
  .output(PromptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiQueue = os
  .route({
    method: 'GET',
    path: '/api/queue',
    tags: ['queue'],
    summary: 'Get queue information',
    description: 'Returns information about running and pending items in the queue',
    successDescription: 'Success',
  })
  .output(QueueInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiQueue = os
  .route({
    method: 'POST',
    path: '/api/queue',
    tags: ['queue'],
    summary: 'Manage queue operations',
    description:
      'Deprecated. Prefer the jobs-namespace cancel endpoints:\nPOST /api/jobs/cancel for cancelling jobs by ID, and\nPOST /api/jobs/{job_id}/cancel for a single job.\n\nCancel specific jobs by ID (the `delete` field) or clear all pending\njobs in the queue (the `clear` field). Despite the `delete` naming, this\ndoes not delete anything — listed jobs transition to the cancelled state,\nand `delete` cancels both pending and running jobs (not pending-only as\npreviously documented). Job-by-ID cancellation is superseded by\nPOST /api/jobs/cancel; `clear` has no jobs-namespace replacement yet.\n',
    deprecated: true,
    successDescription: 'Success',
  })
  .input(QueueManageRequestSchema)
  .output(QueueManageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettings = os
  .route({
    method: 'GET',
    path: '/api/settings',
    tags: ['settings'],
    summary: 'Get all user settings',
    description: 'Returns all settings for the authenticated user',
    successDescription: 'Success',
  })
  .output(v.pipe(v.any(), v.description('User settings as key-value pairs')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSettings = os
  .route({
    method: 'POST',
    path: '/api/settings',
    tags: ['settings'],
    summary: 'Update multiple settings',
    description: 'Update multiple settings (merge with existing)',
    successDescription: 'Success',
  })
  .input(v.pipe(v.any(), v.description('Settings to update as key-value pairs')))
  .output(v.pipe(v.any(), v.description('Updated user settings')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSettingsId = os
  .route({
    method: 'GET',
    path: '/api/settings/{id}',
    tags: ['settings'],
    summary: 'Get a specific setting by id',
    description: 'Returns a specific setting value by its id',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(v.object({ value: v.pipe(v.any(), v.description('The setting value')) })),
      v.description('Setting value response'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSettingsId = os
  .route({
    method: 'POST',
    path: '/api/settings/{id}',
    tags: ['settings'],
    summary: 'Update a specific setting by id',
    description: 'Update a specific setting by its id',
    successDescription: 'Success',
  })
  .input(v.object({ id: v.string() }))
  .output(
    v.pipe(
      v.partial(v.object({ value: v.pipe(v.any(), v.description('The updated setting value')) })),
      v.description('Updated setting value response'),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSystemStats = os
  .route({
    method: 'GET',
    path: '/api/system_stats',
    tags: ['system'],
    summary: 'Get system statistics',
    description:
      'Returns system statistics including ComfyUI version, device info, and system resources',
    successDescription: 'Success',
  })
  .output(SystemStatsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTags = os
  .route({
    method: 'GET',
    path: '/api/tags',
    tags: ['file'],
    summary: 'List all tags',
    description:
      'Retrieves a list of all tags used across assets.\nIncludes usage counts and filtering options.\n',
    successDescription: 'Tags retrieved successfully',
  })
  .input(
    v.object({
      prefix: v.optional(v.string()),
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
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      order: v.optional(v.optional(v.picklist(['count_desc', 'name_asc']), 'count_desc')),
      include_zero: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      include_public: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasks = os
  .route({
    method: 'GET',
    path: '/api/tasks',
    tags: ['task'],
    summary: 'List background tasks',
    description:
      'Retrieve a paginated list of background tasks for the authenticated user.\nSupports filtering by task type, status, and creation time.\n',
    successDescription: 'Success - Tasks retrieved',
  })
  .input(
    v.object({
      task_name: v.optional(v.string()),
      idempotency_key: v.optional(v.string()),
      status: v.optional(v.string()),
      created_after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      created_before: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      sort_order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(TasksListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksTaskId = os
  .route({
    method: 'GET',
    path: '/api/tasks/{task_id}',
    tags: ['task'],
    summary: 'Get task details',
    description: 'Retrieve full details for a specific background task.\n',
    successDescription: 'Success - Task details retrieved',
  })
  .input(
    v.object({
      task_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(TaskResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUploadImage = os
  .route({
    method: 'POST',
    path: '/api/upload/image',
    tags: ['file'],
    summary: 'Upload an image file',
    description:
      'Upload an image file to cloud storage.\n\nImage limits:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
    successDescription: 'Image uploaded successfully',
  })
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Filename of the uploaded image')),
        subfolder: v.pipe(v.string(), v.description('Subfolder path where image was saved')),
        type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUploadMask = os
  .route({
    method: 'POST',
    path: '/api/upload/mask',
    tags: ['file'],
    summary: 'Upload a mask image',
    description:
      'Upload a mask image to be applied to an existing image.\n\nImage limits apply to both the uploaded mask and the referenced\noriginal image:\n  - Maximum file size: 50 MB\n  - Maximum width/height per edge: 16384 px\n  - Maximum total pixel count: 64 megapixels (67108864 pixels)\n\nUploads that exceed any of these limits are rejected with HTTP 400.\n',
    successDescription: 'Mask uploaded successfully',
  })
  .output(
    v.partial(
      v.object({
        name: v.pipe(v.string(), v.description('Filename of the uploaded mask')),
        subfolder: v.pipe(v.string(), v.description('Subfolder path where mask was saved')),
        type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUser = os
  .route({
    method: 'GET',
    path: '/api/user',
    tags: ['user'],
    summary: 'Get current user information',
    description: 'Returns information about the currently authenticated user',
    successDescription: 'Success',
  })
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserdata = os
  .route({
    method: 'GET',
    path: '/api/userdata',
    tags: ['user'],
    summary: 'List user data files',
    description:
      'Returns a list of user data files in the specified directory, optionally recursively and with full metadata.',
    successDescription: 'A list of user data files.',
  })
  .input(
    v.object({
      dir: v.optional(v.string()),
      recurse: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      split: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      full_info: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(GetUserDataResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserdataFile = os
  .route({
    method: 'GET',
    path: '/api/userdata/{file}',
    tags: ['user'],
    summary: 'Get user data file',
    description: 'Returns the requested user data file if it exists.',
    successDescription: 'Successfully retrieved the file.',
  })
  .input(v.object({ file: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserdataFile = os
  .route({
    method: 'POST',
    path: '/api/userdata/{file}',
    tags: ['user'],
    summary: 'Upload or update a user data file',
    description:
      "Upload a file to a user's data directory. Optional query parameters allow\ncontrol over overwrite behavior and response detail.\n",
    successDescription: 'File uploaded successfully.',
  })
  .input(
    v.object({
      file: v.string(),
      overwrite: v.optional(v.optional(v.picklist(['true', 'false']), 'true')),
      full_info: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
    }),
  )
  .output(UserDataResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiUserdataFile = os
  .route({
    method: 'DELETE',
    path: '/api/userdata/{file}',
    tags: ['user'],
    summary: 'Delete a user data file',
    description:
      "Delete a user data file from the database. The file parameter should be\nthe relative path within the user's data directory.\n",
    successStatus: 204,
    successDescription: 'File deleted successfully (No Content).',
  })
  .input(v.object({ file: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserdataFileMoveDest = os
  .route({
    method: 'POST',
    path: '/api/userdata/{file}/move/{dest}',
    tags: ['user'],
    summary: 'Move or rename a user data file',
    description:
      "Move or rename a file within a user's data directory, with options for\ncontrolling overwrite behavior and response format.\n",
    successDescription: 'File moved successfully.',
  })
  .input(
    v.object({
      file: v.string(),
      dest: v.string(),
      overwrite: v.optional(v.optional(v.picklist(['true', 'false']), 'true')),
    }),
  )
  .output(UserDataResponseFullSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserdataFilePublish = os
  .route({
    method: 'GET',
    path: '/api/userdata/{file}/publish',
    tags: ['workflows'],
    summary: 'Get publish info for a workflow file',
    description:
      'Returns the publish status and share info for a workflow identified by its userdata path.',
    successDescription: 'Publish info (publish_time is null if never published)',
  })
  .input(v.object({ file: v.string() }))
  .output(WorkflowPublishInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiUserdataFilePublish = os
  .route({
    method: 'POST',
    path: '/api/userdata/{file}/publish',
    tags: ['workflows'],
    summary: 'Publish a workflow file',
    description:
      'Creates a new published_workflow record from the latest version and snapshots the provided assets.',
    successDescription: 'Workflow published',
  })
  .input(
    v.object({
      file: v.string(),
      asset_ids: v.pipe(
        v.array(v.string()),
        v.description('IDs of assets (inputs and models) to snapshot.'),
      ),
    }),
  )
  .output(WorkflowPublishInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({
    method: 'GET',
    path: '/api/users',
    tags: ['user'],
    summary: 'ComfyUI userdata storage info',
    description:
      'ComfyUI legacy users endpoint. Returns information about how user\ndata is stored. In cloud this is always server-managed, so callers\nreceive a constant response indicating server-side storage.\n',
    successDescription: 'Userdata storage information',
  })
  .output(
    v.object({
      migrated: v.pipe(
        v.boolean(),
        v.description('Whether user data has been migrated (always true in cloud)'),
      ),
      storage: v.pipe(
        v.string(),
        v.description('Where user data is stored (always "server" in cloud)'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiVhsQueryvideo = os
  .route({
    method: 'GET',
    path: '/api/vhs/queryvideo',
    tags: ['file'],
    summary: 'Query VHS video metadata',
    description:
      'VHS custom node endpoint that returns metadata about a video file\n(frame count, fps, resolution, duration). Currently returns default\nplaceholder values; real ffprobe integration is a follow-up.\n',
    successDescription: 'Video metadata',
  })
  .input(v.object({ filename: v.string() }))
  .output(
    v.object({
      source: v.pipe(
        v.object({
          duration: v.pipe(v.number(), v.description('Duration in seconds')),
          fps: v.pipe(v.number(), v.description('Frames per second')),
          frames: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total frame count')),
          size: v.pipe(
            v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
            v.description('[width, height] in pixels'),
          ),
        }),
        v.description('Source video metadata'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiView = os
  .route({
    method: 'GET',
    path: '/api/view',
    tags: ['file'],
    summary: 'View a file',
    description:
      "Retrieve and view a file from the ComfyUI file system.\nThis endpoint is typically used to view generated images or other output files.\nCookie auth is allowed on this endpoint because it's used by img/video tags in browsers.\n",
    successDescription:
      'Success - File content returned (used when channel or res parameter is present)',
  })
  .input(
    v.object({
      filename: v.pipe(v.string(), v.metadata({ examples: ['ComfyUI_00004_.png'] })),
      subfolder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tests/foo/bar'] }))),
      type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['output'] }))),
      fullpath: v.optional(v.string()),
      format: v.optional(v.string()),
      frame_rate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      workflow: v.optional(v.string()),
      timestamp: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1234567890] }),
        ),
      ),
      channel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['rgb'] }))),
      res: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 64, maximum: 1024 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(64),
            v.maxValue(1024),
          ),
          v.metadata({ examples: [256] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorkflowTemplates = os
  .route({
    method: 'GET',
    path: '/api/workflow_templates',
    tags: ['workflow'],
    summary: 'Get available workflow templates',
    description: 'Returns available workflow templates',
    successDescription: 'Success',
  })
  .output(v.pipe(v.object({}), v.description('Empty object for workflow templates')))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorkflows = os
  .route({
    method: 'GET',
    path: '/api/workflows',
    tags: ['workflows'],
    summary: 'List workflows',
    description:
      'Returns a paginated list of workflows for the authenticated user in the current workspace.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(100),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      offset: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      name: v.optional(v.string()),
      default_view: v.optional(v.picklist(['workflow', 'app'])),
      sort: v.optional(
        v.optional(v.picklist(['create_time', 'update_time', 'name']), 'create_time'),
      ),
      order: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
    }),
  )
  .output(WorkflowListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorkflows = os
  .route({
    method: 'POST',
    path: '/api/workflows',
    tags: ['workflows'],
    summary: 'Create a new workflow',
    description: 'Creates a new workflow with its first version.',
    successStatus: 201,
    successDescription: 'Workflow created successfully',
  })
  .input(CreateWorkflowRequestSchema)
  .output(WorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorkflowsWorkflowId = os
  .route({
    method: 'GET',
    path: '/api/workflows/{workflow_id}',
    tags: ['workflows'],
    summary: 'Get workflow',
    description: 'Retrieves workflow metadata by ID.',
    successDescription: 'Success',
  })
  .input(v.object({ workflow_id: v.string() }))
  .output(WorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiWorkflowsWorkflowId = os
  .route({
    method: 'DELETE',
    path: '/api/workflows/{workflow_id}',
    tags: ['workflows'],
    summary: 'Delete workflow',
    description: 'Soft-deletes a workflow.',
    successStatus: 204,
    successDescription: 'Workflow deleted successfully',
  })
  .input(v.object({ workflow_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiWorkflowsWorkflowId = os
  .route({
    method: 'PATCH',
    path: '/api/workflows/{workflow_id}',
    tags: ['workflows'],
    summary: 'Update workflow metadata',
    description: 'Updates mutable workflow metadata (name, description, default_view).',
    successDescription: 'Success',
  })
  .input(
    v.object({
      workflow_id: v.string(),
      default_view: v.optional(
        v.pipe(v.picklist(['workflow', 'app']), v.description('New default view mode')),
      ),
      description: v.optional(v.pipe(v.string(), v.description('New description'))),
      name: v.optional(v.pipe(v.string(), v.description('New display name'))),
    }),
  )
  .output(WorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorkflowsWorkflowIdContent = os
  .route({
    method: 'GET',
    path: '/api/workflows/{workflow_id}/content',
    tags: ['workflows'],
    summary: 'Get workflow content',
    description: 'Retrieves the latest version of a workflow and its JSON content.',
    successDescription: 'Success',
  })
  .input(v.object({ workflow_id: v.string() }))
  .output(WorkflowVersionContentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorkflowsWorkflowIdFork = os
  .route({
    method: 'POST',
    path: '/api/workflows/{workflow_id}/fork',
    tags: ['workflows'],
    summary: 'Fork a workflow',
    description: 'Creates a new workflow by forking from an existing version.',
    successStatus: 201,
    successDescription: 'Workflow forked successfully',
  })
  .input(
    v.object({
      workflow_id: v.string(),
      name: v.optional(v.pipe(v.string(), v.description('Name for the forked workflow'))),
      source_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Version number to fork from'),
      ),
    }),
  )
  .output(WorkflowResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiWorkflowsWorkflowIdVersions = os
  .route({
    method: 'POST',
    path: '/api/workflows/{workflow_id}/versions',
    tags: ['workflows'],
    summary: 'Create a new version',
    description:
      'Creates a new workflow version with updated workflow JSON. Uses optimistic concurrency via base_version.',
    successStatus: 201,
    successDescription: 'Version created successfully',
  })
  .input(
    v.object({
      workflow_id: v.string(),
      base_version: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The version number this change is based on (for optimistic concurrency)'),
      ),
      workflow_json: v.pipe(v.any(), v.description('The updated ComfyUI workflow JSON')),
    }),
  )
  .output(WorkflowVersionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiWorkflowsPublishedShareId = os
  .route({
    method: 'GET',
    path: '/api/workflows/published/{share_id}',
    tags: ['workflows'],
    summary: 'Get a published workflow by share ID',
    description:
      "Returns the published workflow details including the status of each\npublished asset relative to the caller's library. Authentication is required.\n",
    successDescription: 'Published workflow details with asset statuses',
  })
  .input(v.object({ share_id: v.string() }))
  .output(PublishedWorkflowDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
