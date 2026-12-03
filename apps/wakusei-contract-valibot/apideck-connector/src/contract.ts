import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getConnectorApis: oc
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
    .output(GetApisResponseSchema),
  getConnectorApisId: oc
    .route({
      method: 'GET',
      path: '/connector/apis/{id}',
      tags: ['APIs'],
      summary: 'Get API',
      description: 'Get API',
      successDescription: 'Apis',
    })
    .input(v.object({ id: v.string() }))
    .output(GetApiResponseSchema),
  getConnectorApisIdResourcesResourceId: oc
    .route({
      method: 'GET',
      path: '/connector/apis/{id}/resources/{resource_id}',
      tags: ['API Resources'],
      summary: 'Get API Resource',
      description: 'Get API Resource',
      successDescription: 'ApiResources',
    })
    .input(v.object({ id: v.string(), resource_id: v.string() }))
    .output(GetApiResourceResponseSchema),
  getConnectorApisIdResourcesResourceIdCoverage: oc
    .route({
      method: 'GET',
      path: '/connector/apis/{id}/resources/{resource_id}/coverage',
      tags: ['API Resources'],
      summary: 'Get API Resource Coverage',
      description: 'Get API Resource Coverage',
      successDescription: 'ApiResources',
    })
    .input(v.object({ id: v.string(), resource_id: v.string() }))
    .output(GetApiResourceCoverageResponseSchema),
  getConnectorConnectors: oc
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
    .output(GetConnectorsResponseSchema),
  getConnectorConnectorsId: oc
    .route({
      method: 'GET',
      path: '/connector/connectors/{id}',
      tags: ['Connectors'],
      summary: 'Get Connector',
      description: 'Get Connector',
      successDescription: 'Connectors',
    })
    .input(v.object({ id: v.string() }))
    .output(GetConnectorResponseSchema),
  getConnectorConnectorsIdDocsDocId: oc
    .route({
      method: 'GET',
      path: '/connector/connectors/{id}/docs/{doc_id}',
      tags: ['Connector Docs'],
      summary: 'Get Connector Doc content',
      description: 'Get Connector Doc content',
      successDescription: 'Connectors',
    })
    .input(v.object({ id: v.string(), doc_id: v.string() })),
  getConnectorConnectorsIdResourcesResourceId: oc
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
    .output(GetConnectorResourceResponseSchema),
}
