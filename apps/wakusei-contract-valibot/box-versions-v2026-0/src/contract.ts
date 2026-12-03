import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AiSessionsSchema,
  AutomateWorkflowsSchema,
  DocumentSplitCreateRequestSchema,
  DocumentSplitCreateResponseSchema,
  DocumentSplitSchema,
  DocumentSplitsSchema,
  NotesConvertRequestBodySchema,
  NotesConvertResponseSchema,
  QueryInsightsRequestBodySchema,
  QueryInsightsSchema,
  QueryRequestBodySchema,
  QueryResultsSchema,
  ShuttleAgentCredentialsSchema,
  ShuttleDiscoveredSubjectsSchema,
  ShuttleJobCreateRequestSchema,
  ShuttleJobPermissionConflictStrategySchema,
  ShuttleJobScheduleCreateRequestSchema,
  ShuttleJobScheduleSchema,
  ShuttleJobScheduleTriggerSchema,
  ShuttleJobSchedulesSchema,
  ShuttleJobSchema,
  ShuttleJobsSchema,
  ShuttleMappingErrorsSchema,
  ShuttlePathEntriesSchema,
  ShuttlePathMappingCreateRequestSchema,
  ShuttlePathMappingImportCreateRequestSchema,
  ShuttlePathMappingLocationInputSchema,
  ShuttlePathMappingSchema,
  ShuttlePathMappingTargetLocationInputSchema,
  ShuttlePathMappingsSchema,
  ShuttleReportCreateRequestSchema,
  ShuttleReportSchema,
  ShuttleReportsSchema,
  ShuttleRunSchema,
  ShuttleRunsSchema,
  ShuttleSubjectMappingCreateRequestSchema,
  ShuttleSubjectMappingImportCreateRequestSchema,
  ShuttleSubjectMappingSchema,
  ShuttleSubjectMappingsSchema,
  ShuttleSystemCreateRequestSchema,
  ShuttleSystemSchema,
  ShuttleSystemsSchema,
  ShuttleTargetSubjectInputSchema,
} from './components'

export const contract = {
  getAutomateWorkflows: oc
    .route({
      method: 'GET',
      path: '/automate_workflows',
      tags: ['Automate Workflows'],
      summary: 'List Automate workflows defined as callable actions',
      description:
        'Returns workflow actions from Automate for a folder, using the\n`WORKFLOW` action category.',
      successDescription: 'Returns workflow actions that can be manually started.',
    })
    .input(
      v.object({
        folder_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
        marker: v.optional(v.string()),
      }),
    )
    .output(AutomateWorkflowsSchema),
  postAutomateWorkflowsWorkflowIdStart: oc
    .route({
      method: 'POST',
      path: '/automate_workflows/{workflow_id}/start',
      tags: ['Automate Workflows'],
      summary: 'Start Automate workflow',
      description:
        'Starts an Automate workflow manually by using a workflow action ID and file IDs.',
      successStatus: 204,
      successDescription: 'Starts the workflow.',
    })
    .input(
      v.object({
        workflow_id: v.string(),
        workflow_action_id: v.pipe(
          v.string(),
          v.description('The callable action ID used to trigger the selected workflow.'),
          v.metadata({ examples: ['981'] }),
        ),
        file_ids: v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.metadata({ examples: ['123'] }))), v.minLength(1)),
          v.description('The files to process with the selected workflow.'),
          v.metadata({ examples: [['123']] }),
        ),
      }),
    ),
  postNotesConvert: oc
    .route({
      method: 'POST',
      path: '/notes/convert',
      tags: ['Convert to Box Note'],
      summary: 'Convert content to Box Note',
      description:
        'Creates a Box Note (`.boxnote` file) from supported source content. See the `content_format` field for supported formats.',
      successStatus: 201,
      successDescription: 'The note was created successfully.',
    })
    .input(NotesConvertRequestBodySchema)
    .output(NotesConvertResponseSchema),
  getDocumentSplits: oc
    .route({
      method: 'GET',
      path: '/document_splits',
      tags: ['Document Split'],
      summary: 'List Document Split jobs',
      description:
        'Returns a paginated list of Document Split jobs accessible to the\nauthenticated user.',
      successDescription: 'Returns a paginated list of Document Split jobs.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(DocumentSplitsSchema),
  postDocumentSplits: oc
    .route({
      method: 'POST',
      path: '/document_splits',
      tags: ['Document Split'],
      summary: 'Create Document Split job',
      description:
        'Initiates a Document Split job for the supplied source file. The job runs\nasynchronously; clients can poll the returned job ID to track progress.\n\nAll split-specific input lives under `split_input`. When\n`split_input.split_type` is `manual`, provide\n`split_input.split_definition` (continuous page ranges; `version` may be\nomitted or `v_1`). When `split_input.split_type` is `page_selection`,\nprovide `split_input.page_selection` (non-linear page segments; `version`\nmay be omitted or `v_2`). `split_input.prompt` must not be provided for\neither of those variants. When `split_input.split_type` is `smart`,\n`split_input.prompt` is required and neither\n`split_input.split_definition` nor `split_input.page_selection` must be\nprovided.',
      successStatus: 202,
      successDescription:
        'The Document Split job was accepted for processing. Returns a reference\nto the newly created job.',
    })
    .input(DocumentSplitCreateRequestSchema)
    .output(DocumentSplitCreateResponseSchema),
  getDocumentSplitsDocumentSplitId: oc
    .route({
      method: 'GET',
      path: '/document_splits/{document_split_id}',
      tags: ['Document Split'],
      summary: 'Get Document Split job by ID',
      description:
        'Returns details for a single Document Split job identified by its ID,\nincluding the current status, the input definition, and any output files\nproduced by the job.',
      successDescription: 'Returns the Document Split job.',
    })
    .input(v.object({ document_split_id: v.string() }))
    .output(DocumentSplitSchema),
  postQuery: oc
    .route({
      method: 'POST',
      path: '/query',
      tags: ['Query'],
      summary: 'Box Query',
      description:
        'Runs a query to discover Box items using a logical predicate, similar to a SQL\nWHERE clause. The predicate can filter across multiple metadata templates and\nitem fields in a single request. Results can be sorted, paginated with markers,\nand shaped with fields so each entry includes additional item or metadata\nattributes.\n\nThis is the item-retrieval endpoint in the Query API (version 2026.0). Unlike\nthe [Metadata Query API](https://developer.box.com/reference/post-metadata-queries-execute-read),\nit is not limited to a single metadata template or to files and folders. For\ntotals and grouped metrics over the same predicates, use\n[Query Insights](https://developer.box.com/reference/v2026.0/post-query-insights)\ninstead of paging through every matching item.\n\nFor predicate syntax, parameters, examples, pagination behavior, and error\ncodes, see the\n[Box Query guide](https://developer.box.com/guides/query/box-query). For shared\nresponse schemas, including Query results and result entries, see\n[Query resources](https://developer.box.com/reference/v2026.0/query-resources).',
      successDescription: 'Returns a paginated list of items matching the query.',
    })
    .input(QueryRequestBodySchema)
    .output(QueryResultsSchema),
  postQueryInsights: oc
    .route({
      method: 'POST',
      path: '/query_insights',
      tags: ['Query'],
      summary: 'Create insights for Box items',
      description:
        'Computes aggregated metrics over Box items matching a query predicate.\nFilters are applied first, followed by optional grouping, after which the\nrequested metrics (such as `sum`, `avg`, `min`, `max`, and `count`) are\ncomputed for each resulting group or over the entire filtered dataset.',
      successDescription: 'Returns the computed insight entries.',
    })
    .input(QueryInsightsRequestBodySchema)
    .output(QueryInsightsSchema),
  getShuttleSystems: oc
    .route({
      method: 'GET',
      path: '/shuttle_systems',
      tags: ['Shuttle'],
      summary: 'List shuttle systems',
      description:
        'Returns a paginated list of shuttle systems accessible to the\nauthenticated user.',
      successDescription: 'Returns a paginated list of shuttle systems.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleSystemsSchema),
  postShuttleSystems: oc
    .route({
      method: 'POST',
      path: '/shuttle_systems',
      tags: ['Shuttle'],
      summary: 'Create shuttle system',
      description:
        'Creates a new shuttle system. Only Windows agent systems can be created\nthrough the public API; other system types must be configured through the\nShuttle application.',
      successStatus: 201,
      successDescription: 'Returns the newly created shuttle system.',
    })
    .input(ShuttleSystemCreateRequestSchema)
    .output(ShuttleSystemSchema),
  getShuttleSystemsShuttleSystemId: oc
    .route({
      method: 'GET',
      path: '/shuttle_systems/{shuttle_system_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle system by ID',
      description:
        'Returns details for a single shuttle system identified by its ID,\nincluding its type and connection state.',
      successDescription: 'Returns the shuttle system.',
    })
    .input(v.object({ shuttle_system_id: v.string() }))
    .output(ShuttleSystemSchema),
  putShuttleSystemsShuttleSystemId: oc
    .route({
      method: 'PUT',
      path: '/shuttle_systems/{shuttle_system_id}',
      tags: ['Shuttle'],
      summary: 'Update shuttle system',
      description:
        'Updates the mutable properties of an existing shuttle system identified by\nits ID. Only the fields supplied in the request body are changed.',
      successDescription: 'Returns the updated shuttle system.',
    })
    .input(
      v.object({
        shuttle_system_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The updated display name for the shuttle system.'),
            v.metadata({ examples: ['NYC File Server (Primary)'] }),
          ),
        ),
      }),
    )
    .output(ShuttleSystemSchema),
  deleteShuttleSystemsShuttleSystemId: oc
    .route({
      method: 'DELETE',
      path: '/shuttle_systems/{shuttle_system_id}',
      tags: ['Shuttle'],
      summary: 'Delete shuttle system',
      description:
        'Permanently deletes the shuttle system identified by its ID. This does not\naffect content that has already been migrated.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the shuttle system was successfully\ndeleted.',
    })
    .input(v.object({ shuttle_system_id: v.string() })),
  postShuttleSystemsShuttleSystemIdIssueRegistrationToken: oc
    .route({
      method: 'POST',
      path: '/shuttle_systems/{shuttle_system_id}/issue_registration_token',
      tags: ['Shuttle'],
      summary: 'Issue registration token for Windows system',
      description:
        'Issues a new installation token for the Windows shuttle system identified\nby its ID. Paste the returned token into the Windows agent installer to\nregister the agent with this system.',
      successDescription: 'Returns the agent installation credentials for the Windows system.',
    })
    .input(v.object({ shuttle_system_id: v.string() }))
    .output(ShuttleAgentCredentialsSchema),
  getShuttleJobs: oc
    .route({
      method: 'GET',
      path: '/shuttle_jobs',
      tags: ['Shuttle'],
      summary: 'List shuttle jobs',
      description:
        'Returns a paginated list of shuttle jobs accessible to the authenticated\nuser.',
      successDescription: 'Returns a paginated list of shuttle jobs.',
    })
    .input(
      v.object({
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleJobsSchema),
  postShuttleJobs: oc
    .route({
      method: 'POST',
      path: '/shuttle_jobs',
      tags: ['Shuttle'],
      summary: 'Create shuttle job',
      description:
        'Creates a new shuttle job that describes a migration from the given source\nsystem into Box.',
      successStatus: 201,
      successDescription: 'Returns the newly created shuttle job.',
    })
    .input(ShuttleJobCreateRequestSchema)
    .output(ShuttleJobSchema),
  getShuttleJobsShuttleJobId: oc
    .route({
      method: 'GET',
      path: '/shuttle_jobs/{shuttle_job_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle job by ID',
      description:
        'Returns details for a single shuttle job identified by its ID, including\nits current state, mapping-preparation state, and configured source system.',
      successDescription: 'Returns the shuttle job.',
    })
    .input(v.object({ shuttle_job_id: v.string() }))
    .output(ShuttleJobSchema),
  putShuttleJobsShuttleJobId: oc
    .route({
      method: 'PUT',
      path: '/shuttle_jobs/{shuttle_job_id}',
      tags: ['Shuttle'],
      summary: 'Update shuttle job',
      description:
        'Updates the mutable properties of an existing shuttle job identified by its\nID. Only the fields supplied in the request body are changed.',
      successDescription: 'Returns the updated shuttle job.',
    })
    .input(
      v.object({
        shuttle_job_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('The human-readable name of the shuttle job.'),
            v.metadata({ examples: ['Q4 SharePoint to Box'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional free-form comment describing the shuttle job.'),
            v.metadata({ examples: ['Migrating the finance department archives.'] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.description('A single tag associated with the shuttle job.'),
                v.metadata({ examples: ['q4'] }),
              ),
            ),
            v.description('A list of free-form tags associated with the shuttle job.'),
            v.metadata({ examples: [['q4', 'hr']] }),
          ),
        ),
        account_mapping: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is_enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether account mapping is enabled for the shuttle job.'),
                  v.metadata({ examples: [true] }),
                ),
                permission_conflict_strategy: v.pipe(
                  v.union([
                    ShuttleJobPermissionConflictStrategySchema,
                    v.pipe(
                      v.nullable(v.partial(v.strictObject({}))),
                      v.description('The definition for a null schema type in OpenAPI `3.0`.'),
                    ),
                  ]),
                  v.description(
                    'The strategy used to resolve permission conflicts. `null` when\nunset.',
                  ),
                  v.metadata({ examples: ['preserve_structure_restrict_sharing'] }),
                ),
                are_external_shares_mapped: v.pipe(
                  v.boolean(),
                  v.description('Whether external shares are mapped during the migration.'),
                  v.metadata({ examples: [false] }),
                ),
                are_permissions_mapped: v.pipe(
                  v.boolean(),
                  v.description('Whether permissions are mapped during the migration.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
            ),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.partial(
              v.object({
                bandwidth_limit_bytes_per_sec: v.pipe(
                  v.nullable(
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
                  ),
                  v.description(
                    'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                  ),
                  v.metadata({ examples: [10485760] }),
                ),
                are_deletions_mirrored: v.pipe(
                  v.boolean(),
                  v.description('Whether deletions in the source system are mirrored in Box.'),
                  v.metadata({ examples: [false] }),
                ),
                are_file_versions_synced: v.pipe(
                  v.boolean(),
                  v.description('Whether prior file versions are synced during the migration.'),
                  v.metadata({ examples: [true] }),
                ),
                max_file_versions: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.number(),
                      v.integer(),
                      v.minValue(-2147483648),
                      v.maxValue(2147483647),
                    ),
                  ),
                  v.description(
                    'The maximum number of file versions to sync. `null` when unlimited.',
                  ),
                  v.metadata({ examples: [10] }),
                ),
                is_overwrite_enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether existing files in Box are overwritten.'),
                  v.metadata({ examples: [false] }),
                ),
                are_completed_mappings_skipped_on_rerun: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                is_content_scanning_enabled: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                include_shared_source_folders: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
                include_shared_destination_folders: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            v.description('The tunable settings that control how the shuttle job runs.'),
          ),
        ),
      }),
    )
    .output(ShuttleJobSchema),
  deleteShuttleJobsShuttleJobId: oc
    .route({
      method: 'DELETE',
      path: '/shuttle_jobs/{shuttle_job_id}',
      tags: ['Shuttle'],
      summary: 'Delete shuttle job',
      description:
        'Permanently deletes the shuttle job identified by its ID. This does not\naffect content that has already been migrated.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the shuttle job was successfully deleted.',
    })
    .input(v.object({ shuttle_job_id: v.string() })),
  postShuttleJobsShuttleJobIdStart: oc
    .route({
      method: 'POST',
      path: '/shuttle_jobs/{shuttle_job_id}/start',
      tags: ['Shuttle'],
      summary: 'Start shuttle job',
      description:
        'Starts the job in the given mode. When no body is provided the job runs in\nsimulation mode.',
      successStatus: 202,
      successDescription: 'The shuttle job was accepted and is being started.',
    })
    .input(
      v.object({
        shuttle_job_id: v.string(),
        mode: v.optional(
          v.pipe(
            v.picklist(['transfer', 'simulation', 'scan', 'analysis']),
            v.description('The run mode. Defaults to simulation when omitted.'),
            v.metadata({ examples: ['simulation'] }),
          ),
        ),
      }),
    ),
  postShuttleJobsShuttleJobIdStop: oc
    .route({
      method: 'POST',
      path: '/shuttle_jobs/{shuttle_job_id}/stop',
      tags: ['Shuttle'],
      summary: 'Stop shuttle job',
      description:
        'Stops a running shuttle job identified by its ID. Any work already in\nprogress is allowed to finish before the job transitions to a stopped\nstate.',
      successStatus: 202,
      successDescription: 'The shuttle job was accepted and is being stopped.',
    })
    .input(v.object({ shuttle_job_id: v.string() })),
  postShuttleJobsShuttleJobIdPrepareMigration: oc
    .route({
      method: 'POST',
      path: '/shuttle_jobs/{shuttle_job_id}/prepare_migration',
      tags: ['Shuttle'],
      summary: 'Prepare migration',
      description:
        'Validates the configured account and path mappings before a transfer. Only\nrelevant when account mapping is enabled.',
      successStatus: 202,
      successDescription: 'The migration preparation was accepted and is being processed.',
    })
    .input(v.object({ shuttle_job_id: v.string() })),
  getShuttleRuns: oc
    .route({
      method: 'GET',
      path: '/shuttle_runs',
      tags: ['Shuttle'],
      summary: 'List shuttle runs',
      description: 'Returns a paginated list of runs for the shuttle job identified by\n`job_id`.',
      successDescription: 'Returns a paginated list of shuttle runs.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleRunsSchema),
  getShuttleRunsShuttleRunId: oc
    .route({
      method: 'GET',
      path: '/shuttle_runs/{shuttle_run_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle run by ID',
      description:
        'Returns details for a single shuttle run identified by its ID, including\nits mode, state, timing, and transfer statistics.',
      successDescription: 'Returns the shuttle run.',
    })
    .input(v.object({ shuttle_run_id: v.string() }))
    .output(ShuttleRunSchema),
  getShuttleJobSchedules: oc
    .route({
      method: 'GET',
      path: '/shuttle_job_schedules',
      tags: ['Shuttle'],
      summary: 'List shuttle job schedules',
      description:
        'Returns a paginated list of schedules for the shuttle job identified by\n`job_id`.',
      successDescription: 'Returns a paginated list of shuttle job schedules.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleJobSchedulesSchema),
  postShuttleJobSchedules: oc
    .route({
      method: 'POST',
      path: '/shuttle_job_schedules',
      tags: ['Shuttle'],
      summary: 'Create shuttle job schedule',
      description:
        "Creates a schedule that starts runs of the shuttle job identified by\n`job_id`. The schedule starts a run either at a wall-clock time or after\nanother job's run meets a condition. Schedules cannot start a run in\n`scan` mode.",
      successStatus: 201,
      successDescription: 'Returns the newly created shuttle job schedule.',
    })
    .input(ShuttleJobScheduleCreateRequestSchema)
    .output(ShuttleJobScheduleSchema),
  getShuttleJobSchedulesShuttleJobScheduleId: oc
    .route({
      method: 'GET',
      path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle job schedule',
      description: 'Retrieves the shuttle job schedule identified by its ID.',
      successDescription: 'Returns the shuttle job schedule.',
    })
    .input(v.object({ shuttle_job_schedule_id: v.string() }))
    .output(ShuttleJobScheduleSchema),
  putShuttleJobSchedulesShuttleJobScheduleId: oc
    .route({
      method: 'PUT',
      path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
      tags: ['Shuttle'],
      summary: 'Update shuttle job schedule',
      description:
        'Updates the mutable properties of an existing shuttle job schedule\nidentified by its ID. Only the fields supplied in the request body are\nchanged. The owning job cannot be changed.',
      successDescription: 'Returns the updated shuttle job schedule.',
    })
    .input(
      v.object({
        shuttle_job_schedule_id: v.string(),
        state: v.optional(
          v.pipe(
            v.picklist(['enabled', 'paused']),
            v.description('Whether the schedule is active.'),
            v.metadata({ examples: ['paused'] }),
          ),
        ),
        run_mode: v.optional(
          v.pipe(
            v.picklist(['transfer', 'simulation', 'analysis']),
            v.description(
              'The kind of run the schedule starts. `scan` is not a valid schedule\nrun mode.',
            ),
            v.metadata({ examples: ['simulation'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An optional human-readable description of the schedule.'),
            v.metadata({ examples: ['Nightly finance share replay.'] }),
          ),
        ),
        trigger: v.optional(ShuttleJobScheduleTriggerSchema),
      }),
    )
    .output(ShuttleJobScheduleSchema),
  deleteShuttleJobSchedulesShuttleJobScheduleId: oc
    .route({
      method: 'DELETE',
      path: '/shuttle_job_schedules/{shuttle_job_schedule_id}',
      tags: ['Shuttle'],
      summary: 'Delete shuttle job schedule',
      description:
        'Permanently deletes the shuttle job schedule identified by its ID. This\ndoes not affect runs that have already started.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the shuttle job schedule was\nsuccessfully deleted.',
    })
    .input(v.object({ shuttle_job_schedule_id: v.string() })),
  getShuttlePathMappings: oc
    .route({
      method: 'GET',
      path: '/shuttle_path_mappings',
      tags: ['Shuttle'],
      summary: 'List shuttle path mappings',
      description:
        'Returns a paginated list of path mappings for the shuttle job identified\nby `job_id`.',
      successDescription: 'Returns a paginated list of shuttle path mappings.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttlePathMappingsSchema),
  postShuttlePathMappings: oc
    .route({
      method: 'POST',
      path: '/shuttle_path_mappings',
      tags: ['Shuttle'],
      summary: 'Create shuttle path mapping',
      description:
        'Creates a path mapping that connects a source location on the migrated\nsystem to a destination in Box for the given shuttle job.',
      successStatus: 201,
      successDescription: 'Returns the newly created shuttle path mapping.',
    })
    .input(ShuttlePathMappingCreateRequestSchema)
    .output(ShuttlePathMappingSchema),
  getShuttlePathMappingsShuttlePathMappingId: oc
    .route({
      method: 'GET',
      path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle path mapping by ID',
      description:
        'Returns details for a single shuttle path mapping identified by its ID,\nincluding the source location and destination, if any.',
      successDescription: 'Returns the shuttle path mapping.',
    })
    .input(v.object({ shuttle_path_mapping_id: v.string() }))
    .output(ShuttlePathMappingSchema),
  putShuttlePathMappingsShuttlePathMappingId: oc
    .route({
      method: 'PUT',
      path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Update shuttle path mapping',
      description:
        'Updates the mutable properties of an existing shuttle path mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      successDescription: 'Returns the updated shuttle path mapping.',
    })
    .input(
      v.object({
        shuttle_path_mapping_id: v.string(),
        is_path_skipped: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this source path should be skipped during the migration.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        source: v.optional(
          v.intersect([
            ShuttlePathMappingLocationInputSchema,
            v.pipe(v.any(), v.description('The source location to migrate from.')),
          ]),
        ),
        target: v.optional(
          v.pipe(
            v.union([
              ShuttlePathMappingTargetLocationInputSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'The destination location to migrate to. Set to `null` to clear the\ndestination, for example when skipping the source path.',
            ),
            v.metadata({
              examples: [
                {
                  type: 'account',
                  path: '/HR Migration',
                  account: { email: 'admin@company.box.com' },
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(ShuttlePathMappingSchema),
  deleteShuttlePathMappingsShuttlePathMappingId: oc
    .route({
      method: 'DELETE',
      path: '/shuttle_path_mappings/{shuttle_path_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Delete shuttle path mapping',
      description:
        'Permanently deletes the shuttle path mapping identified by its ID. This\ndoes not affect content that has already been migrated.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the shuttle path mapping was\nsuccessfully deleted.',
    })
    .input(v.object({ shuttle_path_mapping_id: v.string() })),
  postShuttlePathMappingImports: oc
    .route({
      method: 'POST',
      path: '/shuttle_path_mapping_imports',
      tags: ['Shuttle'],
      summary: 'Create shuttle path mapping import',
      description:
        "Accepts a spreadsheet of path mappings, already stored in Box, and replaces\nthe job's path mappings.\nA file that is not a mapping workbook, or that exceeds the size or row\nlimits (10 MiB Box download limit; 100,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every path mapping on the job. When all\nrows are valid the workbook is deployed in full. When any row is invalid\nthe job ends with no path mappings and `mapping_state` becomes\n`paths_import_rejected` until the next import or the next manual\npath-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `path_import`, messages\nof the form `Row N: …`, at most 500 entries plus one overflow entry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_paths`. Only one import may be in flight per job.",
      successStatus: 202,
      successDescription:
        'The import was accepted. Validation and deployment continue\nasynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until\n`mapping_state` is no longer `importing_paths`. A rejected import ends\nwith `mapping_state` `paths_import_rejected` and an empty path-mapping\nlist; a successful import moves on to a later mapping-preparation state\nsuch as `paths_ready` or `ready`.',
    })
    .input(ShuttlePathMappingImportCreateRequestSchema),
  postShuttleSubjectMappingImports: oc
    .route({
      method: 'POST',
      path: '/shuttle_subject_mapping_imports',
      tags: ['Shuttle'],
      summary: 'Create shuttle subject mapping import',
      description:
        "Accepts a spreadsheet of subject (user and group) mappings, already stored\nin Box, and replaces the job's subject mappings.\nA file that is not a subject-mapping workbook, or that exceeds the size or\nrow limits (10 MiB Box download limit; 50,000 mapping rows), returns `400`\nsynchronously and leaves the job unchanged.\nAn accepted import always replaces every subject mapping on the job. When\nall rows are valid the workbook is deployed in full. When any row is\ninvalid the job ends with no subject mappings and `mapping_state` becomes\n`subjects_import_rejected` until the next import or the next manual\nsubject-mapping change. Row problems are listed by\n`GET /shuttle_mapping_errors?job_id=…` with category `subject_import`,\nmessages of the form `Row N: …`, at most 500 entries plus one overflow\nentry.\nValidation and deployment are asynchronous after acceptance. Poll\n`GET /shuttle_jobs/{shuttle_job_id}` while `mapping_state` is\n`importing_subjects`. Only one import may be in flight per job. The job\nmust map subjects (`account_mapping` enabled) and its source scan must be\nfinished; otherwise the request returns `409`.\n\nExpected workbook format (API clients cannot download the UI template):\nsheets `Users` and/or `Groups` (a sheet named `Subjects` is also accepted).\nColumns are `Source User <Key>`, `Target User <Key>`, `Skip` on `Users`,\nand `Source Group <Key>`, `Target Group <Key>`, `Skip` on `Groups`, where\n`<Key>` is the primary identifier for that role and system:\n- Users: `Email` for most systems; `ID` for `SharePoint` (2007/2010/2013);\n  `Name` for Windows (`windows_union`, stored as the user id).\n- Groups: `Name` for most systems; `Email` for Google Drive admin groups.\nSource rows for a template can be taken from\n`GET /shuttle_discovered_subjects`.",
      successStatus: 202,
      successDescription:
        'The import was accepted. Validation and deployment continue\nasynchronously. Poll `GET /shuttle_jobs/{shuttle_job_id}` until\n`mapping_state` is no longer `importing_subjects`. A rejected import\nends with `mapping_state` `subjects_import_rejected` and an empty\nsubject-mapping list; a successful import moves on to a later\nmapping-preparation state such as `mapping_complete` or `ready`.',
    })
    .input(ShuttleSubjectMappingImportCreateRequestSchema),
  getShuttleSubjectMappings: oc
    .route({
      method: 'GET',
      path: '/shuttle_subject_mappings',
      tags: ['Shuttle'],
      summary: 'List shuttle subject mappings',
      description:
        'Returns a paginated list of subject mappings for the shuttle job identified\nby `job_id`.',
      successDescription: 'Returns a paginated list of shuttle subject mappings.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleSubjectMappingsSchema),
  postShuttleSubjectMappings: oc
    .route({
      method: 'POST',
      path: '/shuttle_subject_mappings',
      tags: ['Shuttle'],
      summary: 'Create shuttle subject mapping',
      description:
        'Creates a subject mapping that connects a discovered source subject to a\nBox user or group for the given shuttle job.',
      successStatus: 201,
      successDescription: 'Returns the newly created shuttle subject mapping.',
    })
    .input(ShuttleSubjectMappingCreateRequestSchema)
    .output(ShuttleSubjectMappingSchema),
  getShuttleSubjectMappingsShuttleSubjectMappingId: oc
    .route({
      method: 'GET',
      path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle subject mapping by ID',
      description:
        'Returns details for a single shuttle subject mapping identified by its ID,\nincluding the source subject and Box target, if any.',
      successDescription: 'Returns the shuttle subject mapping.',
    })
    .input(v.object({ shuttle_subject_mapping_id: v.string() }))
    .output(ShuttleSubjectMappingSchema),
  putShuttleSubjectMappingsShuttleSubjectMappingId: oc
    .route({
      method: 'PUT',
      path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Update shuttle subject mapping',
      description:
        'Updates the mutable properties of an existing shuttle subject mapping\nidentified by its ID. Only the fields supplied in the request body are\nchanged.',
      successDescription: 'Returns the updated shuttle subject mapping.',
    })
    .input(
      v.object({
        shuttle_subject_mapping_id: v.string(),
        is_subject_skipped: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether this subject should be skipped during the migration.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.union([
              ShuttleTargetSubjectInputSchema,
              v.pipe(
                v.nullable(v.partial(v.strictObject({}))),
                v.description('The definition for a null schema type in OpenAPI `3.0`.'),
              ),
            ]),
            v.description(
              'The Box target to map to. Set to `null` only for a skipped subject.\nSetting it to `null` while the mapping is active fails validation.\nUpdating `is_subject_skipped` alone preserves the existing target.',
            ),
            v.metadata({ examples: [{ type: 'user', id: '12345678' }] }),
          ),
        ),
      }),
    )
    .output(ShuttleSubjectMappingSchema),
  deleteShuttleSubjectMappingsShuttleSubjectMappingId: oc
    .route({
      method: 'DELETE',
      path: '/shuttle_subject_mappings/{shuttle_subject_mapping_id}',
      tags: ['Shuttle'],
      summary: 'Delete shuttle subject mapping',
      description: 'Permanently deletes the shuttle subject mapping identified by its ID.',
      successStatus: 204,
      successDescription:
        'Returns an empty response when the shuttle subject mapping was\nsuccessfully deleted.',
    })
    .input(v.object({ shuttle_subject_mapping_id: v.string() })),
  getShuttleDiscoveredSubjects: oc
    .route({
      method: 'GET',
      path: '/shuttle_discovered_subjects',
      tags: ['Shuttle'],
      summary: 'List shuttle discovered subjects',
      description:
        'Returns a paginated list of subjects discovered on the source system for\nthe shuttle job identified by `job_id`.',
      successDescription: 'Returns a paginated list of discovered subjects.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleDiscoveredSubjectsSchema),
  getShuttlePathEntries: oc
    .route({
      method: 'GET',
      path: '/shuttle_path_entries',
      tags: ['Shuttle'],
      summary: 'List shuttle path entries',
      description:
        'Returns a paginated list of source or target path entries for a shuttle\njob. Call with only `job_id` and `side` to list the roots, then browse one\nlevel at a time using `path`, `path_id`, or both. Each entry includes\n`path`, `path_id`, `is_directory`, and a `scope` object (`account` or\n`shared_space`) so a mapping can be created from that row without extra\nbrowse state. Valid values depend on the selected system.',
      successDescription: 'Returns a paginated list of shuttle path entries.',
    })
    .input(
      v.object({
        job_id: v.string(),
        side: v.picklist(['source', 'target']),
        path: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        path_id: v.optional(v.string()),
        account_email: v.optional(v.string()),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttlePathEntriesSchema),
  getShuttleMappingErrors: oc
    .route({
      method: 'GET',
      path: '/shuttle_mapping_errors',
      tags: ['Shuttle'],
      summary: 'List shuttle mapping errors',
      description:
        'Returns a paginated list of mapping errors for a shuttle job. Only the latest\nrecord for each error is returned. The revision field identifies the mapping\nrevision in which that error was generated.',
      successDescription: 'Returns a paginated list of shuttle mapping errors.',
    })
    .input(
      v.object({
        job_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleMappingErrorsSchema),
  getShuttleReports: oc
    .route({
      method: 'GET',
      path: '/shuttle_reports',
      tags: ['Shuttle'],
      summary: 'List shuttle reports',
      description:
        'Returns a paginated list of reports generated for the shuttle run\nidentified by `run_id`.',
      successDescription: 'Returns a paginated list of shuttle reports.',
    })
    .input(
      v.object({
        run_id: v.string(),
        marker: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        ),
      }),
    )
    .output(ShuttleReportsSchema),
  postShuttleReports: oc
    .route({
      method: 'POST',
      path: '/shuttle_reports',
      tags: ['Shuttle'],
      summary: 'Create shuttle report',
      description:
        'Requests asynchronous generation of a report for a shuttle run. The\nreport is returned immediately in `pending` or `processing` status.\nPoll `GET /shuttle_reports/{shuttle_report_id}` while `status` is\n`pending` or `processing`. Stop when `status` is `complete`, `failed`,\n`canceled`, or `unknown`. Repeating this request with the same\nparameters reuses the existing report instead of creating a duplicate.',
      successStatus: 202,
      successDescription:
        'The report was accepted for generation. Returns the shuttle report;\ngeneration continues asynchronously. Repeating this request with the\nsame parameters reuses the existing report instead of creating a\nduplicate.',
    })
    .input(ShuttleReportCreateRequestSchema)
    .output(ShuttleReportSchema),
  getShuttleReportsShuttleReportId: oc
    .route({
      method: 'GET',
      path: '/shuttle_reports/{shuttle_report_id}',
      tags: ['Shuttle'],
      summary: 'Get shuttle report by ID',
      description:
        'Returns details for a single shuttle report identified by its ID,\nincluding generation status and, once generation finishes, the Box\noutput reference.',
      successDescription: 'Returns the shuttle report.',
    })
    .input(v.object({ shuttle_report_id: v.string() }))
    .output(ShuttleReportSchema),
  getAiSessions: oc
    .route({
      method: 'GET',
      path: '/ai_sessions',
      tags: ['AI Sessions'],
      summary: 'List AI sessions',
      description:
        'Returns a marker-paginated list of the AI sessions that the authenticated\nuser can read and that were created through the Box public API. Entries are\nordered by `sort` and `direction`, defaulting to `updated_at` descending so\nthe most recently active session appears first.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.\n\nA page may contain fewer than `limit` entries while further pages remain.\nTreat a non-null `next_marker` as the only signal that more results exist.',
      successDescription: 'Returns a paginated list of AI sessions.',
    })
    .input(
      v.object({
        source: v.literal('api'),
        marker: v.optional(v.string()),
        sort: v.optional(
          v.optional(v.picklist(['created_at', 'updated_at', 'name']), 'updated_at'),
        ),
        direction: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        client_ids: v.optional(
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
      }),
    )
    .output(AiSessionsSchema),
  deleteAiSessionsAiSessionId: oc
    .route({
      method: 'DELETE',
      path: '/ai_sessions/{ai_session_id}',
      tags: ['AI Sessions'],
      summary: 'Delete AI session',
      description:
        "Deletes an AI session created through the Box public API, together with its\nagent tasks. The session's agent-generated files and uploaded files are\nmoved to the trash. Files attached as sources from elsewhere in Box are not\naffected. Deleting a session does not stop a running task or notify the\nagent.\n\nThe access token must have both the `ai.readwrite` and `root_readwrite`\nscopes.",
      successStatus: 204,
      successDescription: 'Returns an empty response when the AI session was successfully deleted.',
    })
    .input(v.object({ ai_session_id: v.string() })),
}
