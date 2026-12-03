import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      name: type('string'),
      'settings?': type({
        'datadog-api-key': type('string')
          .and(/^[A-Za-z0-9]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Datadog API key'),
        site: EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
        'datadog-tags?': type(DbaasDatadogTagSchema)
          .array()
          .describe('Custom tags provided by user'),
        'disable-consumer-stats?': type('boolean').describe(
          'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        ),
        'kafka-consumer-check-instances?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
          .describe(
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          ),
        'kafka-consumer-stats-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
          .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
          .describe(
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          ),
        'max-partition-contexts?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
          .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
          .describe(
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          ),
      }),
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
  .input(type({ 'endpoint-id': type('string.uuid') }))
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
    type({
      'endpoint-id': type('string.uuid'),
      'settings?': type({
        'datadog-api-key': type('string')
          .and(/^[A-Za-z0-9]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Datadog API key'),
        'site?': EnumDatadogSiteSchema.describe('Datadog intake site. Defaults to datadoghq.com'),
        'datadog-tags?': type(DbaasDatadogTagSchema)
          .array()
          .describe('Custom tags provided by user'),
        'disable-consumer-stats?': type('boolean').describe(
          'Disable kafka consumer group metrics. Applies only when attached to kafka services.',
        ),
        'kafka-consumer-check-instances?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100'))
          .describe(
            'Number of separate instances to fetch kafka consumer statistics with. Applies only when attached to kafka services.',
          ),
        'kafka-consumer-stats-timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2n || ctx.mustBe('at least 2'))
          .narrow((data, ctx) => data <= 300n || ctx.mustBe('at most 300'))
          .describe(
            'Number of seconds that datadog will wait to get consumer statistics from brokers. Applies only when attached to kafka services.',
          ),
        'max-partition-contexts?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 200n || ctx.mustBe('at least 200'))
          .narrow((data, ctx) => data <= 200000n || ctx.mustBe('at most 200000'))
          .describe(
            'Maximum number of partition contexts to send. Applies only when attached to kafka services.',
          ),
      }),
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
  .input(type({ 'endpoint-id': type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
