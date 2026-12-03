import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_all: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_any: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_none: Schema.optionalKey(Schema.Array(Schema.String)),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          sort: Schema.Literals([
            'name',
            'created_at',
            'updated_at',
            'size',
            'last_access_time',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('created_at'))),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          include_public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          hash: Schema.optionalKey(Schema.String),
          after: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssets: t.procedure.output(Schema.toStandardSchemaV1(AssetCreatedSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAssetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .output(Schema.toStandardSchemaV1(AssetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAssetsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Updated MIME type of the asset' }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'New display name for the asset' }),
          ),
          preview_id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              description: 'Updated preview asset ID',
            }),
          ),
          user_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Updated custom metadata' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetUpdatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsIdContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          disposition: Schema.Literals(['inline', 'attachment']).pipe(
            Schema.withDecodingDefault(Effect.succeed('attachment')),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to add to the asset' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsModificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAssetsIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isUUID()),
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({ description: 'Tags to remove from the asset' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TagsModificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsFromHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            description: 'Blake3 content hash of the existing asset (blake3: prefix)',
          }),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'MIME type of the asset (e.g., "image/png", "video/mp4")',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name for the asset reference (optional)',
            }),
          ),
          tags: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1))
            .annotate({
              description:
                'Freeform tags for the asset. Common types include "models", "input", "output", and "temp", but any tag can be used in any order.',
            }),
          user_metadata: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'Custom metadata for this asset reference' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headApiAssetsHashHash: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hash: Schema.String.check(Schema.isPattern(/^blake3:[a-f0-9]{64}$/)).annotate({
            jsonSchemaExamples: [
              'blake3:a1b2c3d4e5f67890123456789012345678901234567890123456789012345678',
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsPrune: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marked: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of assets marked as missing',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '"completed", or "cancelled" when a cancel stopped the prune part way; the assets it marked before that stay marked',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          roots: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Root folder paths to scan (if omitted, scans all)',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAssetsSeedCancel: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Struct({ status: Schema.optionalKey(Schema.String) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsSeedStatus: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Scan progress details (files scanned, total, status, etc.)',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAssetsTagsRefine: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          exclude_tags: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_all: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_any: Schema.optionalKey(Schema.Array(Schema.String)),
          tags_none: Schema.optionalKey(Schema.Array(Schema.String)),
          name_contains: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          include_public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssetTagHistogramResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingChurnkeyAuth: t.procedure
    .output(Schema.toStandardSchemaV1(ChurnkeyAuthResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDefaultWorkflow: t.procedure.output(Schema.toStandardSchemaV1(Schema.Unknown)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiDeployBundle: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 200, {
                  expected: 'a string of at most 200 characters',
                }),
              ),
            ).annotate({ description: 'Optional label for the bundle.' }),
          ),
          workflow: Schema.optionalKey(
            Schema.NullOr(Schema.Unknown).annotate({
              description: 'The workflow open in ComfyUI, sent as is.',
            }),
          ),
        }).annotate({ description: 'A JSON object; `{}` is valid. Null members count as absent.' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bundle_id: Schema.String.check(Schema.isUUID()),
          expires_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description: 'When the bundle stops being readable (24 hours after creation).',
          }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description:
              'The Create a Build wizard link that opens the bundle (/profile/builds/new?step=import&bundle=&workspace=&bundle_workspace=).',
          }),
          workspace_id: Schema.String.annotate({
            description: "The workspace the bundle belongs to (the credential's).",
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDeploySummary: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_nodes: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Custom node packages found in the custom_nodes folders',
          }),
          models: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Model files found across the model folders',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEmbeddings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExperimentModels: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(ModelFolderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExperimentModelsFolder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ folder: Schema.String.annotate({ jsonSchemaExamples: ['checkpoints'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ModelFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiExtensions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String).annotate({
          description: 'URL paths (relative to web root) of available extension JS files',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatures: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          agent: Schema.optionalKey(
            Schema.Struct({
              reason: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Why the host failed or crashed. Present whenever set, in any state (including starting after a crash).',
                }),
              ),
              state: Schema.Literals(['starting', 'ready', 'failed']),
            }).annotate({
              description:
                'Local ComfyUI only: lifecycle of the optional local agent host. Present only when the agent is enabled.',
            }),
          ),
          deploy_to_cloud: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Local ComfyUI only: whether the UI should offer Deploy to Cloud. True when the server is not --offline and this installation has ever had a prompt queued by a non-browser client (a persistent marker in the user directory). A discovery hint only: it grants nothing, and the /api/deploy/* routes do not check it. Not settable with --feature-flag.',
            }),
          ),
          free_tier_balance: Schema.optionalKey(
            Schema.Struct({
              allowance: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total free jobs granted for the current period',
              }),
              remaining: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Free jobs remaining (allowance - used, floored at 0)',
              }),
              used: Schema.Number.check(Schema.isInt()).annotate({
                description: 'Free jobs consumed so far',
              }),
            }).annotate({
              description:
                'Free-tier job allowance for an authenticated non-paid (FREE-tier) user in the rollout. Absent for paid users and unauthenticated requests. Synthesized from config before a grant row exists so a brand-new user still sees their full allowance.',
            }),
          ),
          max_upload_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum upload size in bytes',
            }),
          ),
          server_boot_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Local ComfyUI only: a random id that is new on every server start. A client that reconnects and gets a different value knows the server restarted, so node definitions it loaded earlier may be stale. Not settable with --feature-flag.',
            }),
          ),
          supports_preview_metadata: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the server supports preview metadata',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFeedback: t.procedure
    .input(Schema.toStandardSchemaV1(FeedbackRequestSchema))
    .output(Schema.toStandardSchemaV1(FeedbackResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFilesMaskLayers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['abc123def456.png'] }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mask: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Filename of the mask layer' }),
          ),
          paint: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filename of the paint strokes layer',
            }),
          ),
          painted: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filename of the painted image layer',
            }),
          ),
          painted_masked: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filename of the final composite layer',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiFree: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          free_memory: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Run garbage collection and free cached memory',
            }),
          ),
          unload_models: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Unload all models from VRAM/RAM' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, GlobalSubgraphInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiGlobalSubgraphsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GlobalSubgraphDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiHistory: t.procedure
    .input(Schema.toStandardSchemaV1(HistoryManageRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHistoryV2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(HistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiHistoryV2PromptId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ prompt_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(HistoryDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiI18n: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          description: 'Nested map of locale to translation key-value pairs',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInterrupt: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiJobJobIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(JobStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String),
          workflow_id: Schema.optionalKey(Schema.String),
          output_type: Schema.optionalKey(Schema.Literals(['image', 'video', 'audio', '3d'])),
          sort_by: Schema.Literals(['create_time', 'execution_time']).pipe(
            Schema.withDecodingDefault(Effect.succeed('create_time')),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          after: Schema.optionalKey(Schema.String),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()),
          short_link: Schema.optionalKey(Schema.Literals(['ephemeral_tool_chain', 'default'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobDetailResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiJobsJobIdAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_id: Schema.String.check(Schema.isUUID()),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(500),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobAssetsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsJobIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(JobCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiJobsCancel: t.procedure
    .input(Schema.toStandardSchemaV1(JobsCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(JobsCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiNodeReplacements: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Unknown))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiObjectInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, NodeInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrompt: t.procedure.output(Schema.toStandardSchemaV1(PromptInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPrompt: t.procedure
    .input(Schema.toStandardSchemaV1(PromptRequestSchema))
    .output(Schema.toStandardSchemaV1(PromptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiQueue: t.procedure.output(Schema.toStandardSchemaV1(QueueInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiQueue: t.procedure
    .input(Schema.toStandardSchemaV1(QueueManageRequestSchema))
    .output(Schema.toStandardSchemaV1(QueueManageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettings: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'User settings as key-value pairs' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({ description: 'Settings to update as key-value pairs' }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Unknown.annotate({ description: 'Updated user settings' })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSettingsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The setting value' })),
        }).annotate({ description: 'Setting value response' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSettingsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          body: Schema.Unknown.annotate({ description: 'New value for the setting' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Unknown.annotate({ description: 'The updated setting value' }),
          ),
        }).annotate({ description: 'Updated setting value response' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSystemStats: t.procedure
    .output(Schema.toStandardSchemaV1(SystemStatsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prefix: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          order: Schema.Literals(['count_desc', 'name_asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('count_desc')),
          ),
          include_zero: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_public: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListTagsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task_name: Schema.optionalKey(Schema.String),
          idempotency_key: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          created_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          created_before: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          sort_order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
          offset: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TasksListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksTaskId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(TaskResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadImage: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filename of the uploaded image' }),
          ),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subfolder path where image was saved' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUploadMask: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Filename of the uploaded mask' }),
          ),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ description: 'Subfolder path where mask was saved' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Type of upload (e.g., "output")' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUser: t.procedure.output(Schema.toStandardSchemaV1(UserResponseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiUserdata: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dir: Schema.optionalKey(Schema.String),
          recurse: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          split: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          full_info: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetUserDataResponseFullSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
          full_info: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('false')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDataResponseFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiUserdataFile: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFileMoveDest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          dest: Schema.String,
          overwrite: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefault(Effect.succeed('true')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserDataResponseFullSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserdataFilePublish: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowPublishInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiUserdataFilePublish: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String,
          asset_ids: Schema.Array(Schema.String).annotate({
            description: 'IDs of assets (inputs and models) to snapshot.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowPublishInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          migrated: Schema.Boolean.annotate({
            description: 'Whether user data has been migrated (always true in cloud)',
          }),
          storage: Schema.String.annotate({
            description: 'Where user data is stored (always "server" in cloud)',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiVhsQueryvideo: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ filename: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          source: Schema.Struct({
            duration: Schema.Number.annotate({ description: 'Duration in seconds' }),
            fps: Schema.Number.annotate({ description: 'Frames per second' }),
            frames: Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total frame count',
            }),
            size: Schema.Array(Schema.Number.check(Schema.isInt()))
              .check(Schema.isBetweenLength(2, 2))
              .annotate({ description: '[width, height] in pixels' }),
          }).annotate({ description: 'Source video metadata' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiView: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filename: Schema.String.annotate({ jsonSchemaExamples: ['ComfyUI_00004_.png'] }),
          subfolder: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['tests/foo/bar'] }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['output'] })),
          fullpath: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.String),
          frame_rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          workflow: Schema.optionalKey(Schema.String),
          timestamp: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234567890] }),
          ),
          channel: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['rgb'] })),
          res: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(64),
              Schema.isLessThanOrEqualTo(1024),
            ).annotate({ jsonSchemaExamples: [256] }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowTemplates: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({}).annotate({ description: 'Empty object for workflow templates' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
          offset: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          name: Schema.optionalKey(Schema.String),
          default_view: Schema.optionalKey(Schema.Literals(['workflow', 'app'])),
          sort: Schema.Literals(['create_time', 'update_time', 'name']).pipe(
            Schema.withDecodingDefault(Effect.succeed('create_time')),
          ),
          order: Schema.Literals(['asc', 'desc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(CreateWorkflowRequestSchema))
    .output(Schema.toStandardSchemaV1(WorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.String,
          default_view: Schema.optionalKey(
            Schema.Literals(['workflow', 'app']).annotate({ description: 'New default view mode' }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'New description' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: 'New display name' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsWorkflowIdContent: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowVersionContentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdFork: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name for the forked workflow' }),
          ),
          source_version: Schema.Number.check(Schema.isInt()).annotate({
            description: 'Version number to fork from',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiWorkflowsWorkflowIdVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.String,
          base_version: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The version number this change is based on (for optimistic concurrency)',
          }),
          workflow_json: Schema.Unknown.annotate({
            description: 'The updated ComfyUI workflow JSON',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowVersionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWorkflowsPublishedShareId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ share_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(PublishedWorkflowDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
