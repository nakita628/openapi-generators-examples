import { os } from '@orpc/server'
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
    v.object({
      name: TypesNamesSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
    }),
  )
  .output(v.object({ policies: v.array(EnrichTypesSummarySchema) }))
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
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      geo_match: v.optional(
        v.pipe(
          EnrichTypesPolicySchema,
          v.description('Matches enrich data to incoming documents based on a `geo_shape` query.'),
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
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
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
    v.object({
      name: TypesNameSchema,
      master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')),
      wait_for_completion: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      ),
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
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
  .output(v.object({ policies: v.array(EnrichTypesSummarySchema) }))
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
  .input(v.object({ master_timeout: v.optional(v.optional(TypesDurationSchema, '30s')) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
