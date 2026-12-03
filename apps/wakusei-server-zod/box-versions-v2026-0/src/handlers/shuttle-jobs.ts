import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      marker: z.string().exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().max(1000n)).exactOptional(),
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
  .input(z.object({ shuttle_job_id: z.string() }))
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
    z.object({
      shuttle_job_id: z.string(),
      name: z
        .string()
        .min(1)
        .meta({
          description: 'The human-readable name of the shuttle job.',
          examples: ['Q4 SharePoint to Box'],
        })
        .exactOptional(),
      comment: z
        .string()
        .nullable()
        .meta({
          description: 'An optional free-form comment describing the shuttle job.',
          examples: ['Migrating the finance department archives.'],
        })
        .exactOptional(),
      tags: z
        .array(
          z
            .string()
            .meta({
              description: 'A single tag associated with the shuttle job.',
              examples: ['q4'],
            }),
        )
        .meta({
          description: 'A list of free-form tags associated with the shuttle job.',
          examples: [['q4', 'hr']],
        })
        .exactOptional(),
      account_mapping: z
        .object({
          is_enabled: z
            .boolean()
            .meta({
              description: 'Whether account mapping is enabled for the shuttle job.',
              examples: [true],
            })
            .exactOptional(),
          permission_conflict_strategy: z
            .xor([
              ShuttleJobPermissionConflictStrategySchema,
              z
                .strictObject({})
                .nullable()
                .meta({ description: 'The definition for a null schema type in OpenAPI `3.0`.' }),
            ])
            .meta({
              description: 'The strategy used to resolve permission conflicts. `null` when\nunset.',
              examples: ['preserve_structure_restrict_sharing'],
            })
            .exactOptional(),
          are_external_shares_mapped: z
            .boolean()
            .meta({
              description: 'Whether external shares are mapped during the migration.',
              examples: [false],
            })
            .exactOptional(),
          are_permissions_mapped: z
            .boolean()
            .meta({
              description: 'Whether permissions are mapped during the migration.',
              examples: [true],
            })
            .exactOptional(),
        })
        .meta({
          description:
            'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
        })
        .exactOptional(),
      settings: z
        .object({
          bandwidth_limit_bytes_per_sec: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .nullable()
            .meta({
              description:
                'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
              examples: [10485760],
            })
            .exactOptional(),
          are_deletions_mirrored: z
            .boolean()
            .meta({
              description: 'Whether deletions in the source system are mirrored in Box.',
              examples: [false],
            })
            .exactOptional(),
          are_file_versions_synced: z
            .boolean()
            .meta({
              description: 'Whether prior file versions are synced during the migration.',
              examples: [true],
            })
            .exactOptional(),
          max_file_versions: z
            .int32()
            .nullable()
            .meta({
              description: 'The maximum number of file versions to sync. `null` when unlimited.',
              examples: [10],
            })
            .exactOptional(),
          is_overwrite_enabled: z
            .boolean()
            .meta({
              description: 'Whether existing files in Box are overwritten.',
              examples: [false],
            })
            .exactOptional(),
          are_completed_mappings_skipped_on_rerun: z
            .boolean()
            .meta({
              description:
                'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
              examples: [true],
            })
            .exactOptional(),
          is_content_scanning_enabled: z
            .boolean()
            .meta({
              description:
                'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
              examples: [false],
            })
            .exactOptional(),
          include_shared_source_folders: z
            .boolean()
            .meta({
              description:
                'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
              examples: [true],
            })
            .exactOptional(),
          include_shared_destination_folders: z
            .boolean()
            .meta({
              description:
                'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
              examples: [false],
            })
            .exactOptional(),
        })
        .meta({ description: 'The tunable settings that control how the shuttle job runs.' })
        .exactOptional(),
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
  .input(z.object({ shuttle_job_id: z.string() }))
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
    z.object({
      shuttle_job_id: z.string(),
      mode: z
        .enum(['transfer', 'simulation', 'scan', 'analysis'])
        .meta({
          description: 'The run mode. Defaults to simulation when omitted.',
          examples: ['simulation'],
        })
        .exactOptional(),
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
  .input(z.object({ shuttle_job_id: z.string() }))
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
  .input(z.object({ shuttle_job_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
