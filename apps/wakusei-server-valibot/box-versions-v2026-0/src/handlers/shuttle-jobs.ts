import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ShuttleJobCreateRequestSchema,
  ShuttleJobPermissionConflictStrategySchema,
  ShuttleJobSchema,
  ShuttleJobsSchema,
} from '../components'

export const getShuttleJobs = os
  .route({
    method: 'GET',
    path: '/shuttle_jobs',
    tags: ['Shuttle'],
    summary: 'List shuttle jobs',
    description: 'Returns a paginated list of shuttle jobs accessible to the authenticated\nuser.',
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
  .output(ShuttleJobsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleJobs = os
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
  .output(ShuttleJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShuttleJobsShuttleJobId = os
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
  .output(ShuttleJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putShuttleJobsShuttleJobId = os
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
                  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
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
  .output(ShuttleJobSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteShuttleJobsShuttleJobId = os
  .route({
    method: 'DELETE',
    path: '/shuttle_jobs/{shuttle_job_id}',
    tags: ['Shuttle'],
    summary: 'Delete shuttle job',
    description:
      'Permanently deletes the shuttle job identified by its ID. This does not\naffect content that has already been migrated.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the shuttle job was successfully deleted.',
  })
  .input(v.object({ shuttle_job_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleJobsShuttleJobIdStart = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleJobsShuttleJobIdStop = os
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
  .input(v.object({ shuttle_job_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postShuttleJobsShuttleJobIdPrepareMigration = os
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
  .input(v.object({ shuttle_job_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
