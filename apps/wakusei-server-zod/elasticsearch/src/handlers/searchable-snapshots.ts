import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.object({ nodes: z.record(z.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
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
  .input(z.object({ node_id: TypesNodeIdsSchema }))
  .output(z.object({ nodes: z.record(z.string(), SearchableSnapshotsCacheStatsNodeSchema) }))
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
    z.object({
      expand_wildcards: TypesExpandWildcardsSchema.default('open').exactOptional(),
      allow_no_indices: z.stringbool().exactOptional(),
      ignore_unavailable: z.stringbool().exactOptional(),
    }),
  )
  .output(z.object({}))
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
    z.object({
      level: SearchableSnapshotsTypesStatsLevelSchema.default('indices').exactOptional(),
    }),
  )
  .output(z.object({ stats: z.object({}), total: z.object({}) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
