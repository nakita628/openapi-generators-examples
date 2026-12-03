import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'include_tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude_tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_all?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_any?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_none?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name_contains?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'sort?': type("'name' | 'created_at' | 'updated_at' | 'size' | 'last_access_time'"),
      'order?': type("'asc' | 'desc'"),
      'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'hash?': type('string'),
      'after?': type('string'),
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
  .input(type({ id: type('string.uuid') }))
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
    type({
      id: type('string.uuid'),
      'mime_type?': type('string').describe('Updated MIME type of the asset'),
      'name?': type('string').describe('New display name for the asset'),
      'preview_id?': type('string.uuid').describe('Updated preview asset ID'),
      'user_metadata?': type('unknown').describe('Updated custom metadata'),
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
  .input(type({ id: type('string.uuid') }))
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
  .input(type({ id: type('string'), 'disposition?': type("'inline' | 'attachment'") }))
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
    type({
      id: type('string.uuid'),
      tags: type('string[]').and(type('unknown[] >= 1')).describe('Tags to add to the asset'),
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
    type({
      id: type('string.uuid'),
      tags: type('string[]').and(type('unknown[] >= 1')).describe('Tags to remove from the asset'),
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
    type({
      hash: type('string')
        .and(/^blake3:[a-f0-9]{64}$/)
        .describe('Blake3 content hash of the existing asset (blake3: prefix)'),
      'mime_type?': type('string').describe(
        'MIME type of the asset (e.g., "image/png", "video/mp4")',
      ),
      'name?': type('string').describe('Display name for the asset reference (optional)'),
      tags: type('string[]')
        .and(type('unknown[] >= 1'))
        .describe(
          'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
        ),
      'user_metadata?': type('unknown').describe('Custom metadata for this asset reference'),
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
    type({
      'marked?': type('number.integer').describe('Number of assets marked as missing'),
      'status?': type('string').describe(
        '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
      ),
    }),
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
    type({
      'roots?': type('string[]').describe('Root folder paths to scan (if omitted, scans all)'),
    }),
  )
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAssetsSeedCancel = os
  .route({
    method: 'POST',
    path: '/api/assets/seed/cancel',
    summary: 'Cancel an in-progress asset scan',
    description: 'Requests cancellation of the currently-running asset seed job.',
    successDescription: 'Scan cancelled',
  })
  .output(type({ 'status?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAssetsSeedStatus = os
  .route({
    method: 'GET',
    path: '/api/assets/seed/status',
    summary: 'Get asset scan progress',
    description: 'Returns progress/status of the most recent asset seed job.',
    successDescription: 'Scan progress',
  })
  .output(type('unknown').describe('Scan progress details (files scanned, total, status, etc.)'))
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
    type({
      'include_tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'exclude_tags?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_all?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_any?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'tags_none?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'name_contains?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .output(type('unknown'))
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
    type({
      'name?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
        ),
      )
        .or('null')
        .describe('Optional label for the bundle.'),
      'workflow?': type('unknown | null').describe('The workflow open in ComfyUI, sent as is.'),
    }).describe('A JSON object; `{}` is valid. Null members count as absent.'),
  )
  .output(
    type({
      bundle_id: 'string.uuid',
      expires_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('When the bundle stops being readable (24 hours after creation).'),
      url: type('string.url').describe(
        'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
      ),
      workspace_id: type('string').describe(
        "The workspace the bundle belongs to (the credential's).",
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
    type({
      custom_nodes: type('number.integer').describe(
        'Custom node packages found in the custom_nodes folders',
      ),
      models: type('number.integer').describe('Model files found across the model folders'),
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
  .output(type('string[]'))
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
  .output(type(ModelFolderSchema).array())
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
  .input(type({ folder: type('string') }))
  .output(type(ModelFileSchema).array())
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
    type('string[]').describe('URL paths (relative to web root) of available extension JS files'),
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
    type({
      'agent?': type({
        'reason?': type('string').describe(
          'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
        ),
        state: "'starting' | 'ready' | 'failed'",
      }).describe(
        'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
      ),
      'deploy_to_cloud?': type('boolean').describe(
        'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
      ),
      'free_tier_balance?': type({
        allowance: type('number.integer').describe(
          'Total free jobs granted for the current period',
        ),
        remaining: type('number.integer').describe(
          'Free jobs remaining (allowance - used, floored at 0)',
        ),
        used: type('number.integer').describe('Free jobs consumed so far'),
      }).describe(
        'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
      ),
      'max_upload_size?': type('number.integer').describe('Maximum upload size in bytes'),
      'server_boot_id?': type('string').describe(
        'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
      ),
      'supports_preview_metadata?': type('boolean').describe(
        'Whether the server supports preview metadata',
      ),
      '+': 'delete',
    }),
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
  .input(type({ filename: type('string') }))
  .output(
    type({
      'mask?': type('string | null').describe('Filename of the mask layer'),
      'paint?': type('string | null').describe('Filename of the paint strokes layer'),
      'painted?': type('string | null').describe('Filename of the painted image layer'),
      'painted_masked?': type('string | null').describe('Filename of the final composite layer'),
    }),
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
    type({
      'free_memory?': type('boolean').describe('Run garbage collection and free cached memory'),
      'unload_models?': type('boolean').describe('Unload all models from VRAM/RAM'),
    }),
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
  .output(type({ '[string]': GlobalSubgraphInfoSchema }))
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
  .input(type({ id: type('string') }))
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
    type({
      'max_items?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ prompt_id: type('string') }))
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
  .output(type('unknown').describe('Nested map of locale to translation key-value pairs'))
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
  .input(type({ job_id: type('string.uuid') }))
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
    type({
      'status?': type('string'),
      'workflow_id?': type('string'),
      'output_type?': type("'image' | 'video' | 'audio' | '3d'"),
      'sort_by?': type("'create_time' | 'execution_time'"),
      'sort_order?': type("'asc' | 'desc'"),
      'after?': type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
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
    type({
      job_id: type('string.uuid'),
      'short_link?': type("'ephemeral_tool_chain' | 'default'"),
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
    type({
      job_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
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
  .input(type({ job_id: type('string.uuid') }))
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
  .output(type('unknown'))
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
  .output(type({ '[string]': NodeInfoSchema }))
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
  .output(type('unknown').describe('User settings as key-value pairs'))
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
  .input(type('unknown').describe('Settings to update as key-value pairs'))
  .output(type('unknown').describe('Updated user settings'))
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
  .input(type({ id: type('string') }))
  .output(
    type({ 'value?': type('unknown').describe('The setting value') }).describe(
      'Setting value response',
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
  .input(type({ id: type('string') }))
  .output(
    type({ 'value?': type('unknown').describe('The updated setting value') }).describe(
      'Updated setting value response',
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
    type({
      'prefix?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'order?': type("'count_desc' | 'name_asc'"),
      'include_zero?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_public?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      'task_name?': type('string'),
      'idempotency_key?': type('string'),
      'status?': type('string'),
      'created_after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'created_before?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'sort_order?': type("'asc' | 'desc'"),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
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
  .input(type({ task_id: type('string.uuid') }))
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
    type({
      'name?': type('string').describe('Filename of the uploaded image'),
      'subfolder?': type('string').describe('Subfolder path where image was saved'),
      'type?': type('string').describe('Type of upload (e.g., "output")'),
    }),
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
    type({
      'name?': type('string').describe('Filename of the uploaded mask'),
      'subfolder?': type('string').describe('Subfolder path where mask was saved'),
      'type?': type('string').describe('Type of upload (e.g., "output")'),
    }),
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
    type({
      'dir?': type('string'),
      'recurse?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'split?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'full_info?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ file: type('string') }))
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
    type({
      file: type('string'),
      'overwrite?': type("'true' | 'false'"),
      'full_info?': type("'true' | 'false'"),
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
  .input(type({ file: type('string') }))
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
    type({ file: type('string'), dest: type('string'), 'overwrite?': type("'true' | 'false'") }),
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
  .input(type({ file: type('string') }))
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
    type({
      file: type('string'),
      asset_ids: type('string[]').describe('IDs of assets (inputs and models) to snapshot.'),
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
    type({
      migrated: type('boolean').describe(
        'Whether user data has been migrated (always true in cloud)',
      ),
      storage: type('string').describe('Where user data is stored (always "server" in cloud)'),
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
  .input(type({ filename: type('string') }))
  .output(
    type({
      source: type({
        duration: type('number').describe('Duration in seconds'),
        fps: type('number').describe('Frames per second'),
        frames: type('number.integer').describe('Total frame count'),
        size: type('number.integer[]')
          .and(type('unknown[] == 2'))
          .describe('[width, height] in pixels'),
      }).describe('Source video metadata'),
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
    type({
      filename: type('string'),
      'subfolder?': type('string'),
      'type?': type('string'),
      'fullpath?': type('string'),
      'format?': type('string'),
      'frame_rate?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'workflow?': type('string'),
      'timestamp?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'channel?': type('string'),
      'res?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 64 & number.integer <= 1024'),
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
  .output(type({}).describe('Empty object for workflow templates'))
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'name?': type('string'),
      'default_view?': type("'workflow' | 'app'"),
      'sort?': type("'create_time' | 'update_time' | 'name'"),
      'order?': type("'asc' | 'desc'"),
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
  .input(type({ workflow_id: type('string') }))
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
  .input(type({ workflow_id: type('string') }))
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
    type({
      workflow_id: type('string'),
      'default_view?': type("'workflow' | 'app'").describe('New default view mode'),
      'description?': type('string').describe('New description'),
      'name?': type('string').describe('New display name'),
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
  .input(type({ workflow_id: type('string') }))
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
    type({
      workflow_id: type('string'),
      'name?': type('string').describe('Name for the forked workflow'),
      source_version: type('number.integer').describe('Version number to fork from'),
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
    type({
      workflow_id: type('string'),
      base_version: type('number.integer').describe(
        'The version number this change is based on (for optimistic concurrency)',
      ),
      workflow_json: type('unknown').describe('The updated ComfyUI workflow JSON'),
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
  .input(type({ share_id: type('string') }))
  .output(PublishedWorkflowDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
