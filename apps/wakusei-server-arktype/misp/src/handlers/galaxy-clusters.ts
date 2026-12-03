import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
  .output(type({ 'GalaxyCluster?': GalaxyClusterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putGalaxyClustersEditGalaxyClusterId = os
  .route({
    method: 'PUT',
    path: '/galaxy_clusters/edit/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Edit galaxy cluster',
    successDescription: 'Galaxy cluster by ID response',
  })
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(type({ 'GalaxyCluster?': GalaxyClusterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersIndexGalaxyId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/index/{galaxyId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy clusters',
    successDescription: 'Get galaxy clusters response',
  })
  .input(type({ galaxyId: type(GalaxyIdSchema).or(UUIDSchema) }))
  .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array())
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
    type({
      galaxyId: type(GalaxyIdSchema).or(UUIDSchema),
      'context?': type("'all' | 'default' | 'org' | 'deleted'"),
      'searchall?': type('string').describe(
        'Search galaxy clusters by matching any value, description, uuid or galaxy elements values.',
      ),
    }),
  )
  .output(type(type({ 'GalaxyCluster?': GalaxyClusterSchema })).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getGalaxyClustersViewGalaxyClusterId = os
  .route({
    method: 'GET',
    path: '/galaxy_clusters/view/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Get galaxy cluster by ID',
    successDescription: 'Extended galaxy cluster by ID response',
  })
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(type({ 'GalaxyCluster?': ExtendedGalaxyClusterSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersPublishGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/publish/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Publish galaxy cluster',
    successDescription: 'Publish galaxy cluster response',
  })
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(type({ 'message?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postGalaxyClustersUnpublishGalaxyClusterId = os
  .route({
    method: 'POST',
    path: '/galaxy_clusters/unpublish/{galaxyClusterId}',
    tags: ['Galaxy Clusters'],
    summary: 'Unpublish galaxy cluster',
    successDescription: 'Unpublish galaxy cluster response',
  })
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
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
  .input(type({ galaxyClusterId: type(GalaxyClusterIdSchema).or(UUIDSchema) }))
  .output(
    type({
      'saved?': 'boolean',
      'success?': 'boolean',
      'name?': 'string',
      'message?': 'string',
      'url?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
