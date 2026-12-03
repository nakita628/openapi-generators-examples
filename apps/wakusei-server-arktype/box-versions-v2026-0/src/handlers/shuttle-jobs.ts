import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'marker?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
  .input(type({ shuttle_job_id: type('string') }))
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
    type({
      shuttle_job_id: type('string'),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('The human-readable name of the shuttle job.'),
      'comment?': type('string | null').describe(
        'An optional free-form comment describing the shuttle job.',
      ),
      'tags?': type(type('string').describe('A single tag associated with the shuttle job.'))
        .array()
        .describe('A list of free-form tags associated with the shuttle job.'),
      'account_mapping?': type({
        'is_enabled?': type('boolean').describe(
          'Whether account mapping is enabled for the shuttle job.',
        ),
        'permission_conflict_strategy?': type(ShuttleJobPermissionConflictStrategySchema)
          .or(
            type(type({ '+': 'reject' }))
              .or('null')
              .describe('The definition for a null schema type in OpenAPI `3.0`.'),
          )
          .describe('The strategy used to resolve permission conflicts. `null` when\nunset.'),
        'are_external_shares_mapped?': type('boolean').describe(
          'Whether external shares are mapped during the migration.',
        ),
        'are_permissions_mapped?': type('boolean').describe(
          'Whether permissions are mapped during the migration.',
        ),
      }).describe(
        'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
      ),
      'settings?': type({
        'bandwidth_limit_bytes_per_sec?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.'),
        'are_deletions_mirrored?': type('boolean').describe(
          'Whether deletions in the source system are mirrored in Box.',
        ),
        'are_file_versions_synced?': type('boolean').describe(
          'Whether prior file versions are synced during the migration.',
        ),
        'max_file_versions?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('The maximum number of file versions to sync. `null` when unlimited.'),
        'is_overwrite_enabled?': type('boolean').describe(
          'Whether existing files in Box are overwritten.',
        ),
        'are_completed_mappings_skipped_on_rerun?': type('boolean').describe(
          'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
        ),
        'is_content_scanning_enabled?': type('boolean').describe(
          'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
        ),
        'include_shared_source_folders?': type('boolean').describe(
          'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
        ),
        'include_shared_destination_folders?': type('boolean').describe(
          'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
        ),
      }).describe('The tunable settings that control how the shuttle job runs.'),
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
  .input(type({ shuttle_job_id: type('string') }))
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
    type({
      shuttle_job_id: type('string'),
      'mode?': type("'transfer' | 'simulation' | 'scan' | 'analysis'").describe(
        'The run mode. Defaults to simulation when omitted.',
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
  .input(type({ shuttle_job_id: type('string') }))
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
  .input(type({ shuttle_job_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
