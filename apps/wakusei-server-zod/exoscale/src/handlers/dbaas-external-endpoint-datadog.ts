import { os } from '@orpc/server'
import * as z from 'zod'
import {
  DbaasDatadogTagSchema,
  DbaasExternalEndpointDatadogOutputSchema,
  EnumDatadogSiteSchema,
  OperationSchema,
} from '../components'

export const postDbaasExternalEndpointDatadogName = os
  .route({
    method: 'POST',
    path: '/dbaas-external-endpoint-datadog/{name}',
    tags: ['dbaas'],
    description: '[BETA] Create DataDog external integration endpoint',
    successDescription: '200',
  })
  .input(
    z.object({
      name: z.string(),
      settings: z
        .object({
          'datadog-api-key': z
            .string()
            .regex(/^[A-Za-z0-9]{1,256}$/)
            .min(1)
            .max(256)
            .meta({ description: 'Datadog API key' }),
          site: EnumDatadogSiteSchema.meta({
            description: 'Datadog intake site. Defaults to datadoghq.com',
          }),
          'datadog-tags': z
            .array(DbaasDatadogTagSchema)
            .meta({ description: 'Custom tags provided by user' })
            .exactOptional(),
          'disable-consumer-stats': z
            .boolean()
            .meta({
              description:
                'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'kafka-consumer-check-instances': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(100n))
            .meta({
              description:
                'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'kafka-consumer-stats-timeout': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(2n).max(300n))
            .meta({
              description:
                'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'max-partition-contexts': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(200n).max(200000n))
            .meta({
              description:
                'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasExternalEndpointDatadogEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get DataDog external endpoint settings',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(DbaasExternalEndpointDatadogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointDatadogEndpointId = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Update DataDog external integration endpoint',
    successDescription: '200',
  })
  .input(
    z.object({
      'endpoint-id': z.uuid(),
      settings: z
        .object({
          'datadog-api-key': z
            .string()
            .regex(/^[A-Za-z0-9]{1,256}$/)
            .min(1)
            .max(256)
            .meta({ description: 'Datadog API key' }),
          site: EnumDatadogSiteSchema.meta({
            description: 'Datadog intake site. Defaults to datadoghq.com',
          }).exactOptional(),
          'datadog-tags': z
            .array(DbaasDatadogTagSchema)
            .meta({ description: 'Custom tags provided by user' })
            .exactOptional(),
          'disable-consumer-stats': z
            .boolean()
            .meta({
              description:
                'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'kafka-consumer-check-instances': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(100n))
            .meta({
              description:
                'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'kafka-consumer-stats-timeout': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(2n).max(300n))
            .meta({
              description:
                'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
            })
            .exactOptional(),
          'max-partition-contexts': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(200n).max(200000n))
            .meta({
              description:
                'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
            })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasExternalEndpointDatadogEndpointId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-external-endpoint-datadog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Delete DataDog external integration endpoint',
    successDescription: '200',
  })
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
