import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          marker: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
                Schema.isLessThanOrEqualToBigInt(1000n),
              ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleJobsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobs: t.procedure
    .input(Schema.toStandardSchemaV1(ShuttleJobCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(ShuttleJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShuttleJobsShuttleJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(ShuttleJobSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putShuttleJobsShuttleJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_job_id: Schema.String,
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({
              description: 'The human-readable name of the shuttle job.',
              jsonSchemaExamples: ['Q4 SharePoint to Box'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'An optional free-form comment describing the shuttle job.',
              jsonSchemaExamples: ['Migrating the finance department archives.'],
            }),
          ),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'A single tag associated with the shuttle job.',
                jsonSchemaExamples: ['q4'],
              }),
            ).annotate({
              description: 'A list of free-form tags associated with the shuttle job.',
              jsonSchemaExamples: [['q4', 'hr']],
            }),
          ),
          account_mapping: Schema.optionalKey(
            Schema.Struct({
              is_enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether account mapping is enabled for the shuttle job.',
                  jsonSchemaExamples: [true],
                }),
              ),
              permission_conflict_strategy: Schema.optionalKey(
                Schema.Union([
                  ShuttleJobPermissionConflictStrategySchema,
                  Schema.NullOr(
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                  ).annotate({
                    description: 'The definition for a null schema type in OpenAPI `3.0`.',
                  }),
                ]).annotate({
                  description:
                    'The strategy used to resolve permission conflicts. `null` when\nunset.',
                  jsonSchemaExamples: ['preserve_structure_restrict_sharing'],
                }),
              ),
              are_external_shares_mapped: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether external shares are mapped during the migration.',
                  jsonSchemaExamples: [false],
                }),
              ),
              are_permissions_mapped: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether permissions are mapped during the migration.',
                  jsonSchemaExamples: [true],
                }),
              ),
            }).annotate({
              description:
                'The account mapping configuration that controls how source identities\nand permissions are translated into Box.',
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({
              bandwidth_limit_bytes_per_sec: Schema.optionalKey(
                Schema.NullOr(
                  Schema.Union([
                    Schema.BigInt,
                    Schema.Number.check(Schema.isInt()),
                    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                  ])
                    .pipe(
                      Schema.decodeTo(
                        Schema.BigInt,
                        SchemaTransformation.transform({
                          decode: (input) => BigInt(input),
                          encode: (output) => output,
                        }),
                      ),
                    )
                    .check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                ).annotate({
                  description:
                    'The maximum transfer bandwidth in bytes per second. `null` when\nunlimited.',
                  jsonSchemaExamples: [10485760],
                }),
              ),
              are_deletions_mirrored: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether deletions in the source system are mirrored in Box.',
                  jsonSchemaExamples: [false],
                }),
              ),
              are_file_versions_synced: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether prior file versions are synced during the migration.',
                  jsonSchemaExamples: [true],
                }),
              ),
              max_file_versions: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                  description:
                    'The maximum number of file versions to sync. `null` when unlimited.',
                  jsonSchemaExamples: [10],
                }),
              ),
              is_overwrite_enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether existing files in Box are overwritten.',
                  jsonSchemaExamples: [false],
                }),
              ),
              are_completed_mappings_skipped_on_rerun: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether mappings that already completed successfully are skipped when\nthe job is rerun.',
                  jsonSchemaExamples: [true],
                }),
              ),
              is_content_scanning_enabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether migrated content is scanned during the migration. Applies\nonly when the source system supports content scanning; ignored\notherwise.',
                  jsonSchemaExamples: [false],
                }),
              ),
              include_shared_source_folders: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether shared folders on the source are included in the migration.\nApplies only when the source system supports shared folders; ignored\notherwise.',
                  jsonSchemaExamples: [true],
                }),
              ),
              include_shared_destination_folders: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether shared folders on the destination are included in the\nmigration. Applies only when the destination system supports shared\nfolders; ignored otherwise.',
                  jsonSchemaExamples: [false],
                }),
              ),
            }).annotate({
              description: 'The tunable settings that control how the shuttle job runs.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ShuttleJobSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteShuttleJobsShuttleJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          shuttle_job_id: Schema.String,
          mode: Schema.optionalKey(
            Schema.Literals(['transfer', 'simulation', 'scan', 'analysis']).annotate({
              description: 'The run mode. Defaults to simulation when omitted.',
              jsonSchemaExamples: ['simulation'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdStop: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postShuttleJobsShuttleJobIdPrepareMigration: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ shuttle_job_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
