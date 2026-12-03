import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DbaasExternalEndpointRsyslogOutputSchema,
  EnumRsyslogFormatSchema,
  OperationSchema,
} from '../components'

export const postDbaasExternalEndpointRsyslogName = os
  .route({
    method: 'POST',
    path: '/dbaas-external-endpoint-rsyslog/{name}',
    tags: ['dbaas'],
    description: '[BETA] Create RSyslog external integration endpoint',
    successDescription: '200',
  })
  .input(
    type({
      name: type('string'),
      'settings?': type({
        format: EnumRsyslogFormatSchema.describe('Message format'),
        'key?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded client key'),
        'logline?': type('string')
          .and(/^[ -~\t]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('Custom syslog message format'),
        server: type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Rsyslog server IP address or hostname'),
        'ca?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded CA certificate'),
        'cert?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded client certificate'),
        tls: type('boolean').describe('Require TLS'),
        port: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Rsyslog server port'),
        'sd?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Structured data block for log message'),
        'max-message-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe('Rsyslog max message size'),
      }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDbaasExternalEndpointRsyslogEndpointId = os
  .route({
    method: 'GET',
    path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Get RSyslog external integration endpoint settings',
    successDescription: '200',
  })
  .input(type({ 'endpoint-id': type('string.uuid') }))
  .output(DbaasExternalEndpointRsyslogOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDbaasExternalEndpointRsyslogEndpointId = os
  .route({
    method: 'PUT',
    path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Update RSyslog external integration endpoint',
    successDescription: '200',
  })
  .input(
    type({
      'endpoint-id': type('string.uuid'),
      'settings?': type({
        'format?': EnumRsyslogFormatSchema.describe('Message format'),
        'key?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded client key'),
        'logline?': type('string')
          .and(/^[ -~\t]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe('Custom syslog message format'),
        'server?': type('string')
          .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe('Rsyslog server IP address or hostname'),
        'ca?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded CA certificate'),
        'cert?': type('string')
          .narrow(
            (data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters'),
          )
          .describe('PEM encoded client certificate'),
        'tls?': type('boolean').describe('Require TLS'),
        'port?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 65535n || ctx.mustBe('at most 65535'))
          .describe('Rsyslog server port'),
        'sd?': type('string')
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Structured data block for log message'),
        'max-message-size?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 2048n || ctx.mustBe('at least 2048'))
          .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
          .describe('Rsyslog max message size'),
      }),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDbaasExternalEndpointRsyslogEndpointId = os
  .route({
    method: 'DELETE',
    path: '/dbaas-external-endpoint-rsyslog/{endpoint-id}',
    tags: ['dbaas'],
    description: '[BETA] Delete RSyslog external integration endpoint',
    successDescription: '200',
  })
  .input(type({ 'endpoint-id': type('string.uuid') }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
