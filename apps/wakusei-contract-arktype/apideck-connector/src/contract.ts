import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': ApisFilterSchema,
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), resource_id: type('string') }))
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
    .input(type({ id: type('string'), resource_id: type('string') }))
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
      type({
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': ConnectorsFilterSchema,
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string'), doc_id: type('string') })),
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
      type({ id: type('string'), resource_id: type('string'), 'unified_api?': UnifiedApiIdSchema }),
    )
    .output(GetConnectorResourceResponseSchema),
}
