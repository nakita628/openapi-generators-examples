import { os } from '@orpc/server'
import * as z from 'zod'
import { DbaasEndpointOpensearchOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointOpensearchEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(DbaasEndpointOpensearchOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointOpensearchEndpointId = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Update OpenSearch Logs external integration endpoint',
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
            .meta({ description: 'OpenSearch connection URL' })
            .exactOptional(),
          'index-prefix': z
            .string()
            .regex(/^[a-z0-9][a-z0-9-_.]+$/)
            .min(1)
            .max(1000)
            .meta({ description: 'OpenSearch index prefix' })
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
            .meta({ description: 'OpenSearch request timeout limit' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasExternalEndpointOpensearchEndpointId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Delete OpenSearch logs external integration endpoint',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDbaasExternalEndpointOpensearchName = os
  .route({
    method: 'POST',
    path: '/dbaas-external-endpoint-opensearch/{name}',
    tags: ['dbaas'],
    description: '[BETA] Create OpenSearch Logs external integration endpoint',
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
          url: z.string().min(12).max(2048).meta({ description: 'OpenSearch connection URL' }),
          'index-prefix': z
            .string()
            .regex(/^[a-z0-9][a-z0-9-_.]+$/)
            .min(1)
            .max(1000)
            .meta({ description: 'OpenSearch index prefix' }),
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
            .meta({ description: 'OpenSearch request timeout limit' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
