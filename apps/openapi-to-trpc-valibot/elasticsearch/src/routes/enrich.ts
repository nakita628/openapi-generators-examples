import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({ name: TypesNamesSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(v.object({ policies: v.array(EnrichTypesSummarySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyName: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        geo_match: v.optional(
          v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches enrich data to incoming documents based on a `geo_shape` query.',
            ),
          ),
        ),
        match: v.optional(
          v.pipe(
            EnrichTypesPolicySchema,
            v.description('Matches enrich data to incoming documents based on a `term` query.'),
          ),
        ),
        range: v.optional(
          v.pipe(
            EnrichTypesPolicySchema,
            v.description(
              'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
            ),
          ),
        ),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichPolicyName: t.procedure
    .input(
      v.object({ name: TypesNameSchema, master_timeout: v.optional(TypesDurationSchema, '30s') }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyNameExecute: t.procedure
    .input(
      v.object({
        name: TypesNameSchema,
        master_timeout: v.optional(TypesDurationSchema, '30s'),
        wait_for_completion: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          status: EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
          task: TypesTaskIdSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichPolicy: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(v.object({ policies: v.array(EnrichTypesSummarySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichStats: t.procedure
    .input(v.object({ master_timeout: v.optional(TypesDurationSchema, '30s') }))
    .output(
      v.object({
        coordinator_stats: v.pipe(
          v.array(EnrichStatsCoordinatorStatsSchema),
          v.description(
            'Objects containing information about each coordinating ingest node for configured enrich processors.',
          ),
        ),
        executing_policies: v.pipe(
          v.array(EnrichStatsExecutingPolicySchema),
          v.description(
            'Objects containing information about each enrich policy that is currently executing.',
          ),
        ),
        cache_stats: v.optional(
          v.pipe(
            v.array(EnrichStatsCacheStatsSchema),
            v.description(
              'Objects containing information about the enrich cache stats on each ingest node.',
            ),
          ),
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
