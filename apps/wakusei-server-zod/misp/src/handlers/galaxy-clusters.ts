import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGalaxyClustersEditGalaxyClusterId = os
  .route({
    method: 'PUT',
    path: '/galaxy_clusters/edit/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Edit galaxy cluster',
    successDescription: 'Galaxy cluster by ID response',
  })
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersIndexGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/index/{galaxyId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy clusters',
    successDescription: 'Get galaxy clusters response',
  })
  .input(z.object({ galaxyId: z.union([GalaxyIdSchema, UUIDSchema]) }))
  .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })))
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
    z.object({
      galaxyId: z.union([GalaxyIdSchema, UUIDSchema]),
      context: z.enum(['all', 'default', 'org', 'deleted']).exactOptional(),
      searchall: z
        .string()
        .meta({
          description:
            'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
          examples: ['botnet'],
        })
        .exactOptional(),
    }),
  )
  .output(z.array(z.object({ GalaxyCluster: GalaxyClusterSchema.exactOptional() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersViewGalaxyClusterId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/view/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy cluster by ID',
    successDescription: 'Extended galaxy cluster by ID response',
  })
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(z.object({ GalaxyCluster: ExtendedGalaxyClusterSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersPublishGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/publish/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Publish galaxy cluster',
    successDescription: 'Publish galaxy cluster response',
  })
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      message: z
        .string()
        .meta({ examples: ['Publish job queued. Job ID: 4e9d26c275a7b190fcab10029df8c6b6'] })
        .exactOptional(),
    }),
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
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['GalaxyCluster unpublished'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['GalaxyCluster unpublished'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/galaxy_clusters/publish/1'] })
        .exactOptional(),
    }),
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
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['Galaxy cluster successfully soft deleted.'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/galaxy_clusters/delete/1'] })
        .exactOptional(),
    }),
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
  .input(z.object({ galaxyClusterId: z.union([GalaxyClusterIdSchema, UUIDSchema]) }))
  .output(
    z.object({
      saved: z.boolean().exactOptional(),
      success: z.boolean().exactOptional(),
      name: z
        .string()
        .meta({ examples: ['GalaxyCluster restored'] })
        .exactOptional(),
      message: z
        .string()
        .meta({ examples: ['GalaxyCluster restored'] })
        .exactOptional(),
      url: z
        .string()
        .meta({ examples: ['/galaxy_clusters/restore/1'] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
