import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        name: TypesNamesSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(z.object({ policies: z.array(EnrichTypesSummarySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        geo_match: EnrichTypesPolicySchema.meta({
          description: 'Matches enrich data to incoming documents based on a `geo_shape` query.',
        }).exactOptional(),
        match: EnrichTypesPolicySchema.meta({
          description: 'Matches enrich data to incoming documents based on a `term` query.',
        }).exactOptional(),
        range: EnrichTypesPolicySchema.meta({
          description:
            'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
        }).exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEnrichPolicyName: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      }),
    )
    .output(TypesAcknowledgedResponseBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEnrichPolicyNameExecute: t.procedure
    .input(
      z.object({
        name: TypesNameSchema,
        master_timeout: TypesDurationSchema.default('30s').exactOptional(),
        wait_for_completion: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        status: EnrichExecutePolicyExecuteEnrichPolicyStatusSchema.exactOptional(),
        task: TypesTaskIdSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichPolicy: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(z.object({ policies: z.array(EnrichTypesSummarySchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnrichStats: t.procedure
    .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
    .output(
      z.object({
        coordinator_stats: z
          .array(EnrichStatsCoordinatorStatsSchema)
          .meta({
            description:
              'Objects containing information about each coordinating ingest node for configured enrich processors.',
          }),
        executing_policies: z
          .array(EnrichStatsExecutingPolicySchema)
          .meta({
            description:
              'Objects containing information about each enrich policy that is currently executing.',
          }),
        cache_stats: z
          .array(EnrichStatsCacheStatsSchema)
          .meta({
            description:
              'Objects containing information about the enrich cache stats on each ingest node.',
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
