import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.object({ nodes: v.record(v.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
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
  .input(v.object({ node_id: TypesNodeIdsSchema }))
  .output(v.object({ nodes: v.record(v.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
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
    v.object({
      expand_wildcards: v.optional(v.optional(TypesExpandWildcardsSchema, 'open')),
      allow_no_indices: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ignore_unavailable: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.object({}))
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
  .input(
    v.object({
      level: v.optional(v.optional(SearchableSnapshotsTypesStatsLevelSchema, 'indices')),
    }),
  )
  .output(v.object({ stats: v.object({}), total: v.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
