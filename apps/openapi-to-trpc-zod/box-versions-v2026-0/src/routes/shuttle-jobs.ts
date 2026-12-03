import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ShuttleJobCreateRequestSchema,
  ShuttleJobPermissionConflictStrategySchema,
  ShuttleJobSchema,
  ShuttleJobsSchema,
} from '../components'

const t = initTRPC.create()

export const shuttleJobsRouter = t.router({
  getShuttleJobs: t.procedure
    .input(
      z.object({
        marker: z.string().exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().max(1000n))
          .exactOptional(),
      }),
    )
    .output(ShuttleJobsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobs: t.procedure
    .input(ShuttleJobCreateRequestSchema)
    .output(ShuttleJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobsShuttleJobId: t.procedure
    .input(z.object({ shuttle_job_id: z.string() }))
    .output(ShuttleJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobsShuttleJobId: t.procedure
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
                description:
                  'The strategy used to resolve permission conflicts. `null` when\nunset.',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobsShuttleJobId: t.procedure
    .input(z.object({ shuttle_job_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStop: t.procedure
    .input(z.object({ shuttle_job_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdPrepareMigration: t.procedure
    .input(z.object({ shuttle_job_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
