import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          marker: v.string(),
          limit: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
        }),
      ),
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
    .input(v.object({ shuttle_job_id: v.string() }))
    .output(ShuttleJobSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobsShuttleJobId: t.procedure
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
    .output(ShuttleJobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobsShuttleJobId: t.procedure
    .input(v.object({ shuttle_job_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStart: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStop: t.procedure
    .input(v.object({ shuttle_job_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdPrepareMigration: t.procedure
    .input(v.object({ shuttle_job_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
