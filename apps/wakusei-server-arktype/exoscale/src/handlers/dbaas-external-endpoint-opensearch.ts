import { os } from '@orpc/server'
import { type } from 'arktype'
import { DbaasEndpointOpensearchOutputSchema, OperationSchema } from '../components'

export const getDbaasExternalEndpointOpensearchEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-opensearch/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get OpenSearch Logs external integration endpoint settings',
    successDescription: '200',
  })
  .input(type({ 'endpoint-id': type('string.uuid') }))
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
    type({
      'endpoint-id': type('string.uuid'),
      'settings?': type({
        'ca?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded CA certificate'),
        'url?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('OpenSearch connection URL'),
        'index-prefix?': type('string')
          .and(/^[a-z0-9][a-z0-9-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('OpenSearch index prefix'),
        'index-days-max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
          .describe('Maximum number of days of logs to keep'),
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
          .describe('OpenSearch request timeout limit'),
      }),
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
  .input(type({ 'endpoint-id': type('string.uuid') }))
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
    type({
      name: type('string'),
      'settings?': type({
        'ca?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded CA certificate'),
        url: type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('OpenSearch connection URL'),
        'index-prefix': type('string')
          .and(/^[a-z0-9][a-z0-9-_.]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
          .describe('OpenSearch index prefix'),
        'index-days-max?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 10000n || ctx.mustBe('at most 10000'))
          .describe('Maximum number of days of logs to keep'),
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 10n || ctx.mustBe('at least 10'))
          .narrow((data, ctx) => data <= 120n || ctx.mustBe('at most 120'))
          .describe('OpenSearch request timeout limit'),
      }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
