import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(ApisFilterSchema),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), resource_id: v.string() }))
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
  .input(v.object({ id: v.string(), resource_id: v.string() }))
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
    v.object({
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(ConnectorsFilterSchema),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), doc_id: v.string() }))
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
    v.object({
      id: v.string(),
      resource_id: v.string(),
      unified_api: v.optional(UnifiedApiIdSchema),
    }),
  )
  .output(GetConnectorResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
