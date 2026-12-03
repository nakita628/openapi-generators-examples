import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
  EnrichStatsCacheStatsSchema,
  EnrichStatsCoordinatorStatsSchema,
  EnrichStatsExecutingPolicySchema,
  EnrichTypesPolicySchema,
  EnrichTypesSummarySchema,
  TypesAcknowledgedResponseBaseSchema,
  TypesDurationSchema,
  TypesNameSchema,
  TypesNamesSchema,
  TypesTaskIdSchema,
} from '../components'

const t = initTRPC.create()

export const enrichRouter = t.router({
  getEnrichPolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNamesSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policies: Schema.Array(EnrichTypesSummarySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          geo_match: Schema.optionalKey(
            EnrichTypesPolicySchema.annotate({
              description:
                'Matches enrich data to incoming documents based on a `geo_shape` query.',
            }),
          ),
          match: Schema.optionalKey(
            EnrichTypesPolicySchema.annotate({
              description: 'Matches enrich data to incoming documents based on a `term` query.',
            }),
          ),
          range: Schema.optionalKey(
            EnrichTypesPolicySchema.annotate({
              description:
                'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichPolicyName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TypesAcknowledgedResponseBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyNameExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: TypesNameSchema,
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
          wait_for_completion: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(EnrichExecutePolicyExecuteEnrichPolicyStatusSchema),
          task: Schema.optionalKey(TypesTaskIdSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ policies: Schema.Array(EnrichTypesSummarySchema) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichStats: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          master_timeout: TypesDurationSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('30s')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          coordinator_stats: Schema.Array(EnrichStatsCoordinatorStatsSchema).annotate({
            description:
              'Objects containing information about each coordinating ingest node for configured enrich processors.',
          }),
          executing_policies: Schema.Array(EnrichStatsExecutingPolicySchema).annotate({
            description:
              'Objects containing information about each enrich policy that is currently executing.',
          }),
          cache_stats: Schema.optionalKey(
            Schema.Array(EnrichStatsCacheStatsSchema).annotate({
              description:
                'Objects containing information about the enrich cache stats on each ingest node.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
