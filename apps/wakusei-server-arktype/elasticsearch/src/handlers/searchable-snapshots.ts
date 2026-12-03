import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SearchableSnapshotsCacheStatsNodeSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
  TypesExpandWildcardsSchema,
  TypesNodeIdsSchema,
} from '../components'

export const getSearchableSnapshotsCacheStats = os
  .route({
    method: 'GET',
    path: '/_searchable_snapshots/cache/stats',
    tags: ['searchable_snapshots'],
    summary: 'Get cache statistics',
    description:
      'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .output(type({ nodes: type({ '[string]': SearchableSnapshotsCacheStatsNodeSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchableSnapshotsNodeIdCacheStats = os
  .route({
    method: 'GET',
    path: '/_searchable_snapshots/{node_id}/cache/stats',
    tags: ['searchable_snapshots'],
    summary: 'Get cache statistics',
    description:
      'Get statistics about the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Cluster privileges: `manage`\n',
  })
  .input(type({ node_id: TypesNodeIdsSchema }))
  .output(type({ nodes: type({ '[string]': SearchableSnapshotsCacheStatsNodeSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSearchableSnapshotsCacheClear = os
  .route({
    method: 'POST',
    path: '/_searchable_snapshots/cache/clear',
    tags: ['searchable_snapshots'],
    summary: 'Clear the searchable snapshots shared cache',
    description:
      'Clear indices and data streams from the shared cache for partially mounted indices.\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .input(
    type({
      'expand_wildcards?': TypesExpandWildcardsSchema,
      'allow_no_indices?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ignore_unavailable?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchableSnapshotsStats = os
  .route({
    method: 'GET',
    path: '/_searchable_snapshots/stats',
    tags: ['searchable_snapshots'],
    summary: 'Get searchable snapshot statistics',
    description:
      '\n\n## Required authorization\n\n* Index privileges: `manage`\n* Cluster privileges: `manage`\n',
  })
  .input(type({ 'level?': SearchableSnapshotsTypesStatsLevelSchema }))
  .output(type({ stats: type({}), total: type({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
