import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.partial(
      v.object({
        settings: v.partial(
          v.object({
            kafka: v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Kafka broker configuration values'),
            ),
            'kafka-connect': v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Kafka Connect configuration values'),
            ),
            'kafka-rest': v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Kafka REST configuration'),
            ),
            'schema-registry': v.pipe(
              v.partial(
                v.object({
                  properties: v.object({}),
                  additionalProperties: v.boolean(),
                  type: v.string(),
                  title: v.string(),
                }),
              ),
              v.description('Schema Registry configuration'),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
