import { os } from '@orpc/server'
import * as z from 'zod'

export const getDbaasSettingsKafka = os
  .route({
    method: 'GET',
    path: '/dbaas-settings-kafka',
    tags: ['dbaas'],
    summary: 'Get DBaaS Kafka settings',
    description: 'Get DBaaS Kafka settings',
    successDescription: '200',
  })
  .output(
    z.object({
      settings: z
        .object({
          kafka: z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Kafka broker configuration values' })
            .exactOptional(),
          'kafka-connect': z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Kafka Connect configuration values' })
            .exactOptional(),
          'kafka-rest': z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Kafka REST configuration' })
            .exactOptional(),
          'schema-registry': z
            .object({
              properties: z.object({}).exactOptional(),
              additionalProperties: z.boolean().exactOptional(),
              type: z.string().exactOptional(),
              title: z.string().exactOptional(),
            })
            .meta({ description: 'Schema Registry configuration' })
            .exactOptional(),
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
