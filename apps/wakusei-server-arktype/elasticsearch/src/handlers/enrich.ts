import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ name: TypesNamesSchema, 'master_timeout?': TypesDurationSchema }))
  .output(type({ policies: type(EnrichTypesSummarySchema).array() }))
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
    type({
      name: TypesNameSchema,
      'master_timeout?': TypesDurationSchema,
      'geo_match?': EnrichTypesPolicySchema.describe(
        'Matches enrich data to incoming documents based on a `geo_shape` query.',
      ),
      'match?': EnrichTypesPolicySchema.describe(
        'Matches enrich data to incoming documents based on a `term` query.',
      ),
      'range?': EnrichTypesPolicySchema.describe(
        'Matches a number, date, or IP address in incoming documents to a range in the enrich index based on a `term` query.',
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
  .input(type({ name: TypesNameSchema, 'master_timeout?': TypesDurationSchema }))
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
    type({
      name: TypesNameSchema,
      'master_timeout?': TypesDurationSchema,
      'wait_for_completion?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(
    type({
      'status?': EnrichExecutePolicyExecuteEnrichPolicyStatusSchema,
      'task?': TypesTaskIdSchema,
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
  .input(type({ 'master_timeout?': TypesDurationSchema }))
  .output(type({ policies: type(EnrichTypesSummarySchema).array() }))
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
  .input(type({ 'master_timeout?': TypesDurationSchema }))
  .output(
    type({
      coordinator_stats: type(EnrichStatsCoordinatorStatsSchema)
        .array()
        .describe(
          'Objects containing information about each coordinating ingest node for configured enrich processors.',
        ),
      executing_policies: type(EnrichStatsExecutingPolicySchema)
        .array()
        .describe(
          'Objects containing information about each enrich policy that is currently executing.',
        ),
      'cache_stats?': type(EnrichStatsCacheStatsSchema)
        .array()
        .describe(
          'Objects containing information about the enrich cache stats on each ingest node.',
        ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
