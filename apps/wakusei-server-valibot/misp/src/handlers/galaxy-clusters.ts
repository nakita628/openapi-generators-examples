import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ExtendedGalaxyClusterSchema,
  GalaxyClusterIdSchema,
  GalaxyClusterSchema,
  GalaxyIdSchema,
  UUIDSchema,
} from '../components'

export const postGalaxyClustersAddGalaxyId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/add/{galaxyId}',
    tags: ['Galaxy Clusters'],
    summary: 'Add galaxy cluster',
    successDescription: 'Galaxy cluster by ID response',
  })
  .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGalaxyClustersEditGalaxyClusterId = os
  .route({
    method: 'PUT',
    path: '/galaxy_clusters/edit/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Edit galaxy cluster',
    successDescription: 'Galaxy cluster by ID response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersIndexGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/index/{galaxyId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy clusters',
    successDescription: 'Get galaxy clusters response',
  })
  .input(v.object({ galaxyId: v.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersIndexGalaxyId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/index/{galaxyId}',
    tags: ['Galaxy Clusters'],
    summary: 'Search galaxy clusters',
    successDescription: 'Get galaxy clusters response',
  })
  .input(
    v.object({
      galaxyId: v.union([GalaxyIdSchema, UUIDSchema]),
      context: v.optional(v.picklist(['all', 'default', 'org', 'deleted'])),
      searchall: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
          ),
          v.metadata({ examples: ['botnet'] }),
        ),
      ),
    }),
  )
  .output(v.array(v.partial(v.object({ GalaxyCluster: GalaxyClusterSchema }))))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersViewGalaxyClusterId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/view/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy cluster by ID',
    successDescription: 'Extended galaxy cluster by ID response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(v.partial(v.object({ GalaxyCluster: ExtendedGalaxyClusterSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersPublishGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/publish/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Publish galaxy cluster',
    successDescription: 'Publish galaxy cluster response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        message: v.pipe(
          v.string(),
          v.metadata({
            examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersUnpublishGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/unpublish/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Unpublish galaxy cluster',
    successDescription: 'Unpublish galaxy cluster response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster unpublished'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/publish/1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersDeleteGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/delete/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Delete galaxy cluster',
    successDescription: 'Delete galaxy cluster response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(
          v.string(),
          v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
        ),
        message: v.pipe(
          v.string(),
          v.metadata({ examples: ['Galaxy cluster successfully soft deleted.'] }),
        ),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/delete/1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersRestoreGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/restore/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Restore galaxy cluster',
    successDescription: 'Restore galaxy cluster response',
  })
  .input(v.object({ galaxyClusterId: v.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    v.partial(
      v.object({
        saved: v.boolean(),
        success: v.boolean(),
        name: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
        message: v.pipe(v.string(), v.metadata({ examples: ['GalaxyCluster restored'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['/galaxy_clusters/restore/1'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
