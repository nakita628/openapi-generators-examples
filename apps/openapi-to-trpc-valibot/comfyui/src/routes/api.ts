import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAssets: t.procedure
    .input(
      v.object({
        include_tags: v.optional(v.array(v.string())),
        exclude_tags: v.optional(v.array(v.string())),
        tags_all: v.optional(v.array(v.string())),
        tags_any: v.optional(v.array(v.string())),
        tags_none: v.optional(v.array(v.string())),
        name_contains: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        sort: v.optional(
          v.picklist(['name', 'created_at', 'updated_at', 'size', 'last_access_time']),
          'created_at',
        ),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        include_public: v.optional(v.boolean(), true),
        hash: v.optional(v.string()),
        after: v.optional(v.string()),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsIdContent: t.procedure
    .input(
      v.object({
        id: v.string(),
        disposition: v.optional(v.picklist(['inline', 'attachment']), 'attachment'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsIdTags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsIdTags: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsFromHash: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiAssetsHashHash: t.procedure
    .input(
      v.object({
        hash: v.pipe(
          v.pipe(v.string(), v.regex(/^blake3:[a-f0-9]{64}$/)),
          v.metadata({
            examples: ['blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678'],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsPrune: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeed: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeedCancel: t.procedure
    .output(v.partial(v.object({ status: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsSeedStatus: t.procedure
    .output(
      v.pipe(v.any(), v.description('Scan progress details (files scanned, total, status, etc.)')),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsTagsRefine: t.procedure
    .input(
      v.object({
        include_tags: v.optional(v.array(v.string())),
        exclude_tags: v.optional(v.array(v.string())),
        tags_all: v.optional(v.array(v.string())),
        tags_any: v.optional(v.array(v.string())),
        tags_none: v.optional(v.array(v.string())),
        name_contains: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        include_public: v.optional(v.boolean(), true),
      }),
    )
    .output(AssetTagHistogramResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingChurnkeyAuth: t.procedure.output(ChurnkeyAuthResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiDefaultWorkflow: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeployBundle: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeploySummary: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddings: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModels: t.procedure.output(v.array(ModelFolderSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiExperimentModelsFolder: t.procedure
    .input(v.object({ folder: v.pipe(v.string(), v.metadata({ examples: ['checkpoints'] })) }))
    .output(v.array(ModelFileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExtensions: t.procedure
    .output(
      v.pipe(
        v.array(v.string()),
        v.description('URL paths (relative to web root) of available extension JS files'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatures: t.procedure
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
    .input(
      v.object({ filename: v.pipe(v.string(), v.metadata({ examples: ['abc123def456.png'] })) }),
    )
    .output(
      v.partial(
        v.object({
          mask: v.pipe(v.nullable(v.string()), v.description('Filename of the mask layer')),
          paint: v.pipe(
            v.nullable(v.string()),
            v.description('Filename of the paint strokes layer'),
          ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFree: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphs: t.procedure
    .output(v.record(v.string(), GlobalSubgraphInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GlobalSubgraphDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHistory: t.procedure.input(HistoryManageRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiHistoryV2: t.procedure
    .input(
      v.object({
        max_items: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
      }),
    )
    .output(HistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHistoryV2PromptId: t.procedure
    .input(v.object({ prompt_id: v.string() }))
    .output(HistoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiI18n: t.procedure
    .output(v.pipe(v.any(), v.description('Nested map of locale to translation key-value pairs')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInterrupt: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobJobIdStatus: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      v.object({
        status: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        output_type: v.optional(v.picklist(['image', 'video', 'audio', '3d'])),
        sort_by: v.optional(v.picklist(['create_time', 'execution_time']), 'create_time'),
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        after: v.optional(v.string()),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
      }),
    )
    .output(JobsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobIdAssets: t.procedure
    .input(
      v.object({
        job_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(500)), 20),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
      }),
    )
    .output(JobAssetsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsJobIdCancel: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsCancel: t.procedure
    .input(JobsCancelRequestSchema)
    .output(JobsCancelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNodeReplacements: t.procedure.output(v.any()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiObjectInfo: t.procedure.output(v.record(v.string(), NodeInfoSchema)).query(() => {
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
    .output(v.pipe(v.any(), v.description('User settings as key-value pairs')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettings: t.procedure
    .input(v.pipe(v.any(), v.description('Settings to update as key-value pairs')))
    .output(v.pipe(v.any(), v.description('Updated user settings')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.pipe(
        v.partial(v.object({ value: v.pipe(v.any(), v.description('The setting value')) })),
        v.description('Setting value response'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(v.any(), v.description('New value for the setting')),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ value: v.pipe(v.any(), v.description('The updated setting value')) })),
        v.description('Updated setting value response'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemStats: t.procedure.output(SystemStatsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiTags: t.procedure
    .input(
      v.object({
        prefix: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        order: v.optional(v.picklist(['count_desc', 'name_asc']), 'count_desc'),
        include_zero: v.optional(v.boolean(), false),
        include_public: v.optional(v.boolean(), true),
      }),
    )
    .output(ListTagsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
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
        sort_order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
      }),
    )
    .output(TasksListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksTaskId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadImage: t.procedure
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Filename of the uploaded image')),
          subfolder: v.pipe(v.string(), v.description('Subfolder path where image was saved')),
          type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadMask: t.procedure
    .output(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.description('Filename of the uploaded mask')),
          subfolder: v.pipe(v.string(), v.description('Subfolder path where mask was saved')),
          type: v.pipe(v.string(), v.description('Type of upload (e.g., "output")')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure.output(UserResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserdata: t.procedure
    .input(
      v.object({
        dir: v.optional(v.string()),
        recurse: v.optional(v.boolean(), false),
        split: v.optional(v.boolean(), false),
        full_info: v.optional(v.boolean(), false),
      }),
    )
    .output(GetUserDataResponseFullSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFile: t.procedure.input(v.object({ file: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFile: t.procedure
    .input(
      v.object({
        file: v.string(),
        overwrite: v.optional(v.picklist(['true', 'false']), 'true'),
        full_info: v.optional(v.picklist(['true', 'false']), 'false'),
      }),
    )
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserdataFile: t.procedure.input(v.object({ file: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiUserdataFileMoveDest: t.procedure
    .input(
      v.object({
        file: v.string(),
        dest: v.string(),
        overwrite: v.optional(v.picklist(['true', 'false']), 'true'),
      }),
    )
    .output(UserDataResponseFullSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFilePublish: t.procedure
    .input(v.object({ file: v.string() }))
    .output(WorkflowPublishInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFilePublish: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVhsQueryvideo: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiView: t.procedure
    .input(
      v.object({
        filename: v.pipe(v.string(), v.metadata({ examples: ['ComfyUI_00004_.png'] })),
        subfolder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['tests/foo/bar'] }))),
        type: v.optional(v.pipe(v.string(), v.metadata({ examples: ['output'] }))),
        fullpath: v.optional(v.string()),
        format: v.optional(v.string()),
        frame_rate: v.optional(v.pipe(v.number(), v.integer())),
        workflow: v.optional(v.string()),
        timestamp: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1234567890] })),
        ),
        channel: v.optional(v.pipe(v.string(), v.metadata({ examples: ['rgb'] }))),
        res: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(64), v.maxValue(1024)),
            v.metadata({ examples: [256] }),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowTemplates: t.procedure
    .output(v.pipe(v.object({}), v.description('Empty object for workflow templates')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflows: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100)), 20),
        offset: v.optional(v.pipe(v.number(), v.integer()), 0),
        name: v.optional(v.string()),
        default_view: v.optional(v.picklist(['workflow', 'app'])),
        sort: v.optional(v.picklist(['create_time', 'update_time', 'name']), 'create_time'),
        order: v.optional(v.picklist(['asc', 'desc']), 'desc'),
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
    .input(v.object({ workflow_id: v.string() }))
    .output(WorkflowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWorkflowsWorkflowId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowIdContent: t.procedure
    .input(v.object({ workflow_id: v.string() }))
    .output(WorkflowVersionContentResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdFork: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdVersions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsPublishedShareId: t.procedure
    .input(v.object({ share_id: v.string() }))
    .output(PublishedWorkflowDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
