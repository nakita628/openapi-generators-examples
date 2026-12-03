import { os } from '@orpc/server'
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

export const getEnrichPolicyName = os
  .route({
    method: 'GET',
    path: '/_enrich/policy/{name}',
    tags: ['enrich'],
    summary: 'Get an enrich policy',
    description:
      'Returns information about an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `monitor_enrich`,`manage_enrich`\n',
  })
  .input(
    z.object({
      name: TypesNamesSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(z.object({ policies: z.array(EnrichTypesSummarySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichPolicyName = os
  .route({
    method: 'PUT',
    path: '/_enrich/policy/{name}',
    tags: ['enrich'],
    summary: 'Create an enrich policy',
    description:
      'Creates an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEnrichPolicyName = os
  .route({
    method: 'DELETE',
    path: '/_enrich/policy/{name}',
    tags: ['enrich'],
    summary: 'Delete an enrich policy',
    description:
      'Deletes an existing enrich policy and its enrich index.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
    }),
  )
  .output(TypesAcknowledgedResponseBaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEnrichPolicyNameExecute = os
  .route({
    method: 'PUT',
    path: '/_enrich/policy/{name}/_execute',
    tags: ['enrich'],
    summary: 'Run an enrich policy',
    description:
      'Create the enrich index for an existing enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `manage_enrich`\n',
  })
  .input(
    z.object({
      name: TypesNameSchema,
      master_timeout: TypesDurationSchema.default('30s').exactOptional(),
      wait_for_completion: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      status: EnrichExecutePolicyExecuteEnrichPolicyStatusSchema.exactOptional(),
      task: TypesTaskIdSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichPolicy = os
  .route({
    method: 'GET',
    path: '/_enrich/policy',
    tags: ['enrich'],
    summary: 'Get an enrich policy',
    description:
      'Returns information about an enrich policy.\n\n## Required authorization\n\n* Cluster privileges: `monitor_enrich`,`manage_enrich`\n',
  })
  .input(z.object({ master_timeout: TypesDurationSchema.default('30s').exactOptional() }))
  .output(z.object({ policies: z.array(EnrichTypesSummarySchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEnrichStats = os
  .route({
    method: 'GET',
    path: '/_enrich/_stats',
    tags: ['enrich'],
    summary: 'Get enrich stats',
    description:
      'Returns enrich coordinator statistics and information about enrich policies that are currently executing.\n\n## Required authorization\n\n* Cluster privileges: `monitor`,`monitor_enrich`,`manage_enrich`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
