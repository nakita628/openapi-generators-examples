import { os } from '@orpc/server'
import * as v from 'valibot'
import { DbaasEndpointElasticsearchOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointElasticsearchEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-elasticsearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get ElasticSearch Logs external integration endpoint settings',
    successDescription: '200',
  })
  .input(
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      settings: v.optional(
        v.partial(
          v.object({
            ca: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded CA certificate'),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
              v.description('Elasticsearch connection URL'),
            ),
            'index-prefix': v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
                v.minCodePoints(1),
                v.maxCodePoints(1000),
              ),
              v.description('Elasticsearch index prefix'),
            ),
            'index-days-max': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(10000n),
              ),
              v.description('Maximum number of days of logs to keep'),
            ),
            timeout: v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(10n),
                v.maxValue(120n),
              ),
              v.description('Elasticsearch request timeout limit'),
            ),
          }),
        ),
      ),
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
  .input(
    v.object({
      'endpoint-id': v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      name: v.string(),
      settings: v.optional(
        v.object({
          ca: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded CA certificate'),
            ),
          ),
          url: v.pipe(
            v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(2048)),
            v.description('Elasticsearch connection URL'),
          ),
          'index-prefix': v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-z0-9][a-z0-9-_.]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(1000),
            ),
            v.description('Elasticsearch index prefix'),
          ),
          'index-days-max': v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(1n),
                v.maxValue(10000n),
              ),
              v.description('Maximum number of days of logs to keep'),
            ),
          ),
          timeout: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(10n),
                v.maxValue(120n),
              ),
              v.description('Elasticsearch request timeout limit'),
            ),
          ),
        }),
      ),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
