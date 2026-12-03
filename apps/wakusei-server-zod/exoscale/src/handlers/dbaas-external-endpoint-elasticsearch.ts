import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasEndpointElasticsearchOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointElasticsearchEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(DbaasEndpointElasticsearchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointElasticsearchEndpointId = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Update ElasticSearch Logs external integration endpoint',
    successDescription: '200',
  })
  .input(
    z.object({
      'endpoint-id': z.uuid(),
      settings: z
        .object({
          ca: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded CA certificate' })
            .exactOptional(),
          url: z
            .string()
            .min(12)
            .max(2048)
            .meta({ description: 'Elasticsearch connection URL' })
            .exactOptional(),
          'index-prefix': z
            .string()
            .regex(/^[a-z0-9][a-z0-9-_.]+$/)
            .min(1)
            .max(1000)
            .meta({ description: 'Elasticsearch index prefix' })
            .exactOptional(),
          'index-days-max': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(10000n))
            .meta({ description: 'Maximum number of days of logs to keep' })
            .exactOptional(),
          timeout: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(10n).max(120n))
            .meta({ description: 'Elasticsearch request timeout limit' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasExternalEndpointElasticsearchEndpointId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Delete ElasticSearch logs external integration endpoint',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasExternalEndpointElasticsearchName = os
  .route({
    method: 'POST',
    path: '/dbaas-external-endpoint-elasticsearch/{name}',
    tags: ['dbaas'],
    description: '[BETA] Create ElasticSearch Logs external integration endpoint',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string(),
      settings: z
        .object({
          ca: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded CA certificate' })
            .exactOptional(),
          url: z.string().min(12).max(2048).meta({ description: 'Elasticsearch connection URL' }),
          'index-prefix': z
            .string()
            .regex(/^[a-z0-9][a-z0-9-_.]+$/)
            .min(1)
            .max(1000)
            .meta({ description: 'Elasticsearch index prefix' }),
          'index-days-max': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(10000n))
            .meta({ description: 'Maximum number of days of logs to keep' })
            .exactOptional(),
          timeout: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(10n).max(120n))
            .meta({ description: 'Elasticsearch request timeout limit' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
