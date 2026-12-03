import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'settings?': type({
        'kafka?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka broker configuration values'),
        'kafka-connect?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka Connect configuration values'),
        'kafka-rest?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Kafka REST configuration'),
        'schema-registry?': type({
          'properties?': type({}),
          'additionalProperties?': 'boolean',
          'type?': 'string',
          'title?': 'string',
        }).describe('Schema Registry configuration'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
