import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAssets: t.procedure
    .input(
      z.object({
        include_tags: z.array(z.string()).exactOptional(),
        exclude_tags: z.array(z.string()).exactOptional(),
        tags_all: z.array(z.string()).exactOptional(),
        tags_any: z.array(z.string()).exactOptional(),
        tags_none: z.array(z.string()).exactOptional(),
        name_contains: z.string().exactOptional(),
        limit: z.int().min(1).max(500).default(20).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        sort: z
          .enum(['name', 'created_at', 'updated_at', 'size', 'last_access_time'])
          .default('created_at')
          .exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        include_public: z.boolean().default(true).exactOptional(),
        hash: z.string().exactOptional(),
        after: z.string().exactOptional(),
      }),
    )
    .output(ListAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssets: t.procedure.output(AssetCreatedSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(AssetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAssetsId: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        mime_type: z
          .string()
          .meta({ description: 'Updated MIME type of the asset' })
          .exactOptional(),
        name: z.string().meta({ description: 'New display name for the asset' }).exactOptional(),
        preview_id: z.uuid().meta({ description: 'Updated preview asset ID' }).exactOptional(),
        user_metadata: z.any().meta({ description: 'Updated custom metadata' }).exactOptional(),
      }),
    )
    .output(AssetUpdatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsIdContent: t.procedure
    .input(
      z.object({
        id: z.string(),
        disposition: z.enum(['inline', 'attachment']).default('attachment').exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsIdTags: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        tags: z.array(z.string()).min(1).meta({ description: 'Tags to add to the asset' }),
      }),
    )
    .output(TagsModificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsIdTags: t.procedure
    .input(
      z.object({
        id: z.uuid(),
        tags: z.array(z.string()).min(1).meta({ description: 'Tags to remove from the asset' }),
      }),
    )
    .output(TagsModificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsFromHash: t.procedure
    .input(
      z.object({
        hash: z
          .string()
          .regex(/^blake3:[a-f0-9]{64}$/)
          .meta({ description: 'Blake3 content hash of the existing asset (blake3: prefix)' }),
        mime_type: z
          .string()
          .meta({ description: 'MIME type of the asset (e.g., "image/png", "video/mp4")' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Display name for the asset reference (optional)' })
          .exactOptional(),
        tags: z
          .array(z.string())
          .min(1)
          .meta({
            description:
              'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
          }),
        user_metadata: z
          .any()
          .meta({ description: 'Custom metadata for this asset reference' })
          .exactOptional(),
      }),
    )
    .output(AssetCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiAssetsHashHash: t.procedure
    .input(
      z.object({
        hash: z
          .string()
          .regex(/^blake3:[a-f0-9]{64}$/)
          .meta({
            examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsPrune: t.procedure
    .output(
      z.object({
        marked: z.int().meta({ description: 'Number of assets marked as missing' }).exactOptional(),
        status: z
          .string()
          .meta({
            description:
              '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeed: t.procedure
    .input(
      z.object({
        roots: z
          .array(z.string())
          .meta({ description: 'Root folder paths to scan (if omitted, scans all)' })
          .exactOptional(),
      }),
    )
    .output(z.object({ status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeedCancel: t.procedure
    .output(z.object({ status: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsSeedStatus: t.procedure
    .output(
      z.any().meta({ description: 'Scan progress details (files scanned, total, status, etc.)' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsTagsRefine: t.procedure
    .input(
      z.object({
        include_tags: z.array(z.string()).exactOptional(),
        exclude_tags: z.array(z.string()).exactOptional(),
        tags_all: z.array(z.string()).exactOptional(),
        tags_any: z.array(z.string()).exactOptional(),
        tags_none: z.array(z.string()).exactOptional(),
        name_contains: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        include_public: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(AssetTagHistogramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingChurnkeyAuth: t.procedure.output(ChurnkeyAuthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDefaultWorkflow: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeployBundle: t.procedure
    .input(
      z
        .object({
          name: z
            .string()
            .max(200)
            .nullable()
            .meta({ description: 'Optional label for the bundle.' })
            .exactOptional(),
          workflow: z
            .any()
            .nullable()
            .meta({ description: 'The workflow open in ComfyUI, sent as is.' })
            .exactOptional(),
        })
        .meta({ description: 'A JSON object; `{}` is valid. Null members count as absent.' }),
    )
    .output(
      z.object({
        bundle_id: z.uuid(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'When the bundle stops being readable (24 hours after creation).' }),
        url: z
          .url()
          .meta({
            description:
              'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
          }),
        workspace_id: z
          .string()
          .meta({ description: "The workspace the bundle belongs to (the credential's)." }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeploySummary: t.procedure
    .output(
      z.object({
        custom_nodes: z
          .int()
          .meta({ description: 'Custom node packages found in the custom_nodes folders' }),
        models: z.int().meta({ description: 'Model files found across the model folders' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddings: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModels: t.procedure.output(z.array(ModelFolderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModelsFolder: t.procedure
    .input(z.object({ folder: z.string().meta({ examples: ['checkpoints'] }) }))
    .output(z.array(ModelFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExtensions: t.procedure
    .output(
      z
        .array(z.string())
        .meta({ description: 'URL paths (relative to web root) of available extension JS files' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatures: t.procedure
    .output(
      z.looseObject({
        agent: z
          .object({
            reason: z
              .string()
              .meta({
                description:
                  'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
              })
              .exactOptional(),
            state: z.enum(['starting', 'ready', 'failed']),
          })
          .meta({
            description:
              'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
          })
          .exactOptional(),
        deploy_to_cloud: z
          .boolean()
          .meta({
            description:
              'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
          })
          .exactOptional(),
        free_tier_balance: z
          .object({
            allowance: z
              .int()
              .meta({ description: 'Total free jobs granted for the current period' }),
            remaining: z
              .int()
              .meta({ description: 'Free jobs remaining (allowance - used, floored at 0)' }),
            used: z.int().meta({ description: 'Free jobs consumed so far' }),
          })
          .meta({
            description:
              'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
          })
          .exactOptional(),
        max_upload_size: z
          .int()
          .meta({ description: 'Maximum upload size in bytes' })
          .exactOptional(),
        server_boot_id: z
          .string()
          .meta({
            description:
              'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
          })
          .exactOptional(),
        supports_preview_metadata: z
          .boolean()
          .meta({ description: 'Whether the server supports preview metadata' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFeedback: t.procedure
    .input(FeedbackRequestSchema)
    .output(FeedbackResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilesMaskLayers: t.procedure
    .input(z.object({ filename: z.string().meta({ examples: ['abc123def456.png'] }) }))
    .output(
      z.object({
        mask: z
          .string()
          .nullable()
          .meta({ description: 'Filename of the mask layer' })
          .exactOptional(),
        paint: z
          .string()
          .nullable()
          .meta({ description: 'Filename of the paint strokes layer' })
          .exactOptional(),
        painted: z
          .string()
          .nullable()
          .meta({ description: 'Filename of the painted image layer' })
          .exactOptional(),
        painted_masked: z
          .string()
          .nullable()
          .meta({ description: 'Filename of the final composite layer' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFree: t.procedure
    .input(
      z.object({
        free_memory: z
          .boolean()
          .meta({ description: 'Run garbage collection and free cached memory' })
          .exactOptional(),
        unload_models: z
          .boolean()
          .meta({ description: 'Unload all models from VRAM/RAM' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphs: t.procedure
    .output(z.record(z.string(), GlobalSubgraphInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GlobalSubgraphDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHistory: t.procedure.input(HistoryManageRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHistoryV2: t.procedure
    .input(
      z.object({ max_items: z.int().exactOptional(), offset: z.int().default(0).exactOptional() }),
    )
    .output(HistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHistoryV2PromptId: t.procedure
    .input(z.object({ prompt_id: z.string() }))
    .output(HistoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiI18n: t.procedure
    .output(z.any().meta({ description: 'Nested map of locale to translation key-value pairs' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInterrupt: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobJobIdStatus: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .output(JobStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      z.object({
        status: z.string().exactOptional(),
        workflow_id: z.string().exactOptional(),
        output_type: z.enum(['image', 'video', 'audio', '3d']).exactOptional(),
        sort_by: z.enum(['create_time', 'execution_time']).default('create_time').exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        after: z.string().exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
      }),
    )
    .output(JobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobId: t.procedure
    .input(
      z.object({
        job_id: z.uuid(),
        short_link: z.enum(['ephemeral_tool_chain', 'default']).exactOptional(),
      }),
    )
    .output(JobDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobIdAssets: t.procedure
    .input(
      z.object({
        job_id: z.uuid(),
        limit: z.int().min(1).max(500).default(20).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
      }),
    )
    .output(JobAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsJobIdCancel: t.procedure
    .input(z.object({ job_id: z.uuid() }))
    .output(JobCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsCancel: t.procedure
    .input(JobsCancelRequestSchema)
    .output(JobsCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNodeReplacements: t.procedure.output(z.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiObjectInfo: t.procedure.output(z.record(z.string(), NodeInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPrompt: t.procedure.output(PromptInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPrompt: t.procedure
    .input(PromptRequestSchema)
    .output(PromptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQueue: t.procedure.output(QueueInfoSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiQueue: t.procedure
    .input(QueueManageRequestSchema)
    .output(QueueManageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .output(z.any().meta({ description: 'User settings as key-value pairs' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettings: t.procedure
    .input(z.any().meta({ description: 'Settings to update as key-value pairs' }))
    .output(z.any().meta({ description: 'Updated user settings' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z
        .object({ value: z.any().meta({ description: 'The setting value' }).exactOptional() })
        .meta({ description: 'Setting value response' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z.any().meta({ description: 'New value for the setting' }),
      }),
    )
    .output(
      z
        .object({
          value: z.any().meta({ description: 'The updated setting value' }).exactOptional(),
        })
        .meta({ description: 'Updated setting value response' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemStats: t.procedure.output(SystemStatsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTags: t.procedure
    .input(
      z.object({
        prefix: z.string().exactOptional(),
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        order: z.enum(['count_desc', 'name_asc']).default('count_desc').exactOptional(),
        include_zero: z.boolean().default(false).exactOptional(),
        include_public: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      z.object({
        task_name: z.string().exactOptional(),
        idempotency_key: z.string().exactOptional(),
        status: z.string().exactOptional(),
        created_after: z.iso.datetime({ offset: true }).exactOptional(),
        created_before: z.iso.datetime({ offset: true }).exactOptional(),
        sort_order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
      }),
    )
    .output(TasksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksTaskId: t.procedure
    .input(z.object({ task_id: z.uuid() }))
    .output(TaskResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadImage: t.procedure
    .output(
      z.object({
        name: z.string().meta({ description: 'Filename of the uploaded image' }).exactOptional(),
        subfolder: z
          .string()
          .meta({ description: 'Subfolder path where image was saved' })
          .exactOptional(),
        type: z.string().meta({ description: 'Type of upload (e.g., "output")' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadMask: t.procedure
    .output(
      z.object({
        name: z.string().meta({ description: 'Filename of the uploaded mask' }).exactOptional(),
        subfolder: z
          .string()
          .meta({ description: 'Subfolder path where mask was saved' })
          .exactOptional(),
        type: z.string().meta({ description: 'Type of upload (e.g., "output")' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserdata: t.procedure
    .input(
      z.object({
        dir: z.string().exactOptional(),
        recurse: z.boolean().default(false).exactOptional(),
        split: z.boolean().default(false).exactOptional(),
        full_info: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(GetUserDataResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFile: t.procedure.input(z.object({ file: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFile: t.procedure
    .input(
      z.object({
        file: z.string(),
        overwrite: z.enum(['true', 'false']).default('true').exactOptional(),
        full_info: z.enum(['true', 'false']).default('false').exactOptional(),
      }),
    )
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserdataFile: t.procedure.input(z.object({ file: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFileMoveDest: t.procedure
    .input(
      z.object({
        file: z.string(),
        dest: z.string(),
        overwrite: z.enum(['true', 'false']).default('true').exactOptional(),
      }),
    )
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFilePublish: t.procedure
    .input(z.object({ file: z.string() }))
    .output(WorkflowPublishInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFilePublish: t.procedure
    .input(
      z.object({
        file: z.string(),
        asset_ids: z
          .array(z.string())
          .meta({ description: 'IDs of assets (inputs and models) to snapshot.' }),
      }),
    )
    .output(WorkflowPublishInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .output(
      z.object({
        migrated: z
          .boolean()
          .meta({ description: 'Whether user data has been migrated (always true in cloud)' }),
        storage: z
          .string()
          .meta({ description: 'Where user data is stored (always "server" in cloud)' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVhsQueryvideo: t.procedure
    .input(z.object({ filename: z.string() }))
    .output(
      z.object({
        source: z
          .object({
            duration: z.number().meta({ description: 'Duration in seconds' }),
            fps: z.number().meta({ description: 'Frames per second' }),
            frames: z.int().meta({ description: 'Total frame count' }),
            size: z.array(z.int()).length(2).meta({ description: '[width, height] in pixels' }),
          })
          .meta({ description: 'Source video metadata' }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiView: t.procedure
    .input(
      z.object({
        filename: z.string().meta({ examples: ['ComfyUI_00004_.png'] }),
        subfolder: z
          .string()
          .meta({ examples: ['tests/foo/bar'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['output'] })
          .exactOptional(),
        fullpath: z.string().exactOptional(),
        format: z.string().exactOptional(),
        frame_rate: z.int().exactOptional(),
        workflow: z.string().exactOptional(),
        timestamp: z
          .int()
          .meta({ examples: [1234567890] })
          .exactOptional(),
        channel: z
          .string()
          .meta({ examples: ['rgb'] })
          .exactOptional(),
        res: z
          .int()
          .min(64)
          .max(1024)
          .meta({ examples: [256] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowTemplates: t.procedure
    .output(z.object({}).meta({ description: 'Empty object for workflow templates' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflows: t.procedure
    .input(
      z.object({
        limit: z.int().max(100).default(20).exactOptional(),
        offset: z.int().default(0).exactOptional(),
        name: z.string().exactOptional(),
        default_view: z.enum(['workflow', 'app']).exactOptional(),
        sort: z.enum(['create_time', 'update_time', 'name']).default('create_time').exactOptional(),
        order: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    )
    .output(WorkflowListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflows: t.procedure
    .input(CreateWorkflowRequestSchema)
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowId: t.procedure
    .input(z.object({ workflow_id: z.string() }))
    .output(WorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWorkflowsWorkflowId: t.procedure
    .input(z.object({ workflow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        default_view: z
          .enum(['workflow', 'app'])
          .meta({ description: 'New default view mode' })
          .exactOptional(),
        description: z.string().meta({ description: 'New description' }).exactOptional(),
        name: z.string().meta({ description: 'New display name' }).exactOptional(),
      }),
    )
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowIdContent: t.procedure
    .input(z.object({ workflow_id: z.string() }))
    .output(WorkflowVersionContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdFork: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        name: z.string().meta({ description: 'Name for the forked workflow' }).exactOptional(),
        source_version: z.int().meta({ description: 'Version number to fork from' }),
      }),
    )
    .output(WorkflowResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdVersions: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        base_version: z
          .int()
          .meta({
            description: 'The version number this change is based on (for optimistic concurrency)',
          }),
        workflow_json: z.any().meta({ description: 'The updated ComfyUI workflow JSON' }),
      }),
    )
    .output(WorkflowVersionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsPublishedShareId: t.procedure
    .input(z.object({ share_id: z.string() }))
    .output(PublishedWorkflowDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
