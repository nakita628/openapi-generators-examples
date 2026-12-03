import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateRegionResponseSchema,
  CreateRegionSchema,
  RegenerateApiKeyResponseSchema,
  RegionSchema,
  SnapshotManagerCredentialsSchema,
} from '../components'

export const getRegions = os
  .route({
    method: 'GET',
    path: '/regions',
    tags: ['organizations'],
    summary: 'List all available regions for the organization',
    successDescription: 'List of all available regions',
  })
  .output(type(RegionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegions = os
  .route({
    method: 'POST',
    path: '/regions',
    tags: ['organizations'],
    summary: 'Create a new region',
    successStatus: 201,
    successDescription: 'The region has been successfully created.',
  })
  .input(CreateRegionSchema)
  .output(CreateRegionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRegionsId = os
  .route({
    method: 'GET',
    path: '/regions/{id}',
    tags: ['organizations'],
    summary: 'Get region by ID',
  })
  .input(type({ id: type('string') }))
  .output(RegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRegionsId = os
  .route({
    method: 'DELETE',
    path: '/regions/{id}',
    tags: ['organizations'],
    summary: 'Delete a region',
    successStatus: 204,
    successDescription: 'The region has been successfully deleted.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegionsId = os
  .route({
    method: 'PATCH',
    path: '/regions/{id}',
    tags: ['organizations'],
    summary: 'Update region configuration',
  })
  .input(
    type({
      id: type('string'),
      'proxyUrl?': type('string | null').describe('Proxy URL for the region'),
      'sshGatewayUrl?': type('string | null').describe('SSH Gateway URL for the region'),
      'snapshotManagerUrl?': type('string | null').describe('Snapshot Manager URL for the region'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegionsIdRegenerateProxyApiKey = os
  .route({
    method: 'POST',
    path: '/regions/{id}/regenerate-proxy-api-key',
    tags: ['organizations'],
    summary: 'Regenerate proxy API key for a region',
    successDescription: 'The proxy API key has been successfully regenerated.',
  })
  .input(type({ id: type('string') }))
  .output(RegenerateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegionsIdRegenerateSshGatewayApiKey = os
  .route({
    method: 'POST',
    path: '/regions/{id}/regenerate-ssh-gateway-api-key',
    tags: ['organizations'],
    summary: 'Regenerate SSH gateway API key for a region',
    successDescription: 'The SSH gateway API key has been successfully regenerated.',
  })
  .input(type({ id: type('string') }))
  .output(RegenerateApiKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegionsIdRegenerateSnapshotManagerCredentials = os
  .route({
    method: 'POST',
    path: '/regions/{id}/regenerate-snapshot-manager-credentials',
    tags: ['organizations'],
    summary: 'Regenerate snapshot manager credentials for a region',
    successDescription: 'The snapshot manager credentials have been successfully regenerated.',
  })
  .input(type({ id: type('string') }))
  .output(SnapshotManagerCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
