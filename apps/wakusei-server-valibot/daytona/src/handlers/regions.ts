import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(RegionSchema))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRegionsId = os
  .route({
    method: 'PATCH',
    path: '/regions/{id}',
    tags: ['organizations'],
    summary: 'Update region configuration',
  })
  .input(
    v.object({
      id: v.string(),
      proxyUrl: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Proxy URL for the region'),
          v.metadata({ examples: ['https://proxy.example.com'] }),
        ),
      ),
      sshGatewayUrl: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('SSH Gateway URL for the region'),
          v.metadata({ examples: ['ssh://ssh-gateway.example.com'] }),
        ),
      ),
      snapshotManagerUrl: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('Snapshot Manager URL for the region'),
          v.metadata({ examples: ['https://snapshot-manager.example.com'] }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(SnapshotManagerCredentialsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
