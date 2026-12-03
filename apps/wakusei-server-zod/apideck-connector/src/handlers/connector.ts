import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApisFilterSchema,
  ConnectorsFilterSchema,
  GetApiResourceCoverageResponseSchema,
  GetApiResourceResponseSchema,
  GetApiResponseSchema,
  GetApisResponseSchema,
  GetConnectorResourceResponseSchema,
  GetConnectorResponseSchema,
  GetConnectorsResponseSchema,
  UnifiedApiIdSchema,
} from '../components'

export const getConnectorApis = os
  .route({
    method: 'GET',
    path: '/connector/apis',
    tags: ['APIs'],
    summary: 'List APIs',
    description: 'List APIs',
    successDescription: 'Apis',
  })
  .input(
    z.object({
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: ApisFilterSchema.exactOptional(),
    }),
  )
  .output(GetApisResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorApisId = os
  .route({
    method: 'GET',
    path: '/connector/apis/{id}',
    tags: ['APIs'],
    summary: 'Get API',
    description: 'Get API',
    successDescription: 'Apis',
  })
  .input(z.object({ id: z.string() }))
  .output(GetApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorApisIdResourcesResourceId = os
  .route({
    method: 'GET',
    path: '/connector/apis/{id}/resources/{resource_id}',
    tags: ['API Resources'],
    summary: 'Get API Resource',
    description: 'Get API Resource',
    successDescription: 'ApiResources',
  })
  .input(z.object({ id: z.string(), resource_id: z.string() }))
  .output(GetApiResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorApisIdResourcesResourceIdCoverage = os
  .route({
    method: 'GET',
    path: '/connector/apis/{id}/resources/{resource_id}/coverage',
    tags: ['API Resources'],
    summary: 'Get API Resource Coverage',
    description: 'Get API Resource Coverage',
    successDescription: 'ApiResources',
  })
  .input(z.object({ id: z.string(), resource_id: z.string() }))
  .output(GetApiResourceCoverageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorConnectors = os
  .route({
    method: 'GET',
    path: '/connector/connectors',
    tags: ['Connectors'],
    summary: 'List Connectors',
    description: 'List Connectors',
    successDescription: 'Connectors',
  })
  .input(
    z.object({
      cursor: z.string().nullable().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(200),
        )
        .default(20)
        .exactOptional(),
      filter: ConnectorsFilterSchema.exactOptional(),
    }),
  )
  .output(GetConnectorsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorConnectorsId = os
  .route({
    method: 'GET',
    path: '/connector/connectors/{id}',
    tags: ['Connectors'],
    summary: 'Get Connector',
    description: 'Get Connector',
    successDescription: 'Connectors',
  })
  .input(z.object({ id: z.string() }))
  .output(GetConnectorResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorConnectorsIdDocsDocId = os
  .route({
    method: 'GET',
    path: '/connector/connectors/{id}/docs/{doc_id}',
    tags: ['Connector Docs'],
    summary: 'Get Connector Doc content',
    description: 'Get Connector Doc content',
    successDescription: 'Connectors',
  })
  .input(z.object({ id: z.string(), doc_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getConnectorConnectorsIdResourcesResourceId = os
  .route({
    method: 'GET',
    path: '/connector/connectors/{id}/resources/{resource_id}',
    tags: ['Connector Resources'],
    summary: 'Get Connector Resource',
    description: 'Get Connector Resource',
    successDescription: 'ConnectorResources',
  })
  .input(
    z.object({
      id: z.string(),
      resource_id: z.string(),
      unified_api: UnifiedApiIdSchema.exactOptional(),
    }),
  )
  .output(GetConnectorResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
