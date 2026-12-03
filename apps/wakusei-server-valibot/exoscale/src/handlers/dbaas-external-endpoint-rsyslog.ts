import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.string(),
      settings: v.optional(
        v.object({
          format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
          key: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded client key'),
            ),
          ),
          logline: v.optional(
            v.pipe(
              v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
              v.description('Custom syslog message format'),
            ),
          ),
          server: v.pipe(
            v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
            v.description('Rsyslog server IP address or hostname'),
          ),
          ca: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded CA certificate'),
            ),
          ),
          cert: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded client certificate'),
            ),
          ),
          tls: v.pipe(v.boolean(), v.description('Require TLS')),
          port: v.pipe(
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
              v.maxValue(65535n),
            ),
            v.description('Rsyslog server port'),
          ),
          sd: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('Structured data block for log message'),
            ),
          ),
          'max-message-size': v.optional(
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
                v.minValue(2048n),
                v.maxValue(2147483647n),
              ),
              v.description('Rsyslog max message size'),
            ),
          ),
        }),
      ),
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
            format: v.pipe(EnumRsyslogFormatSchema, v.description('Message format')),
            key: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded client key'),
            ),
            logline: v.pipe(
              v.pipe(v.string(), v.regex(/^[ -~\t]+$/), v.minCodePoints(1), v.maxCodePoints(512)),
              v.description('Custom syslog message format'),
            ),
            server: v.pipe(
              v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(255)),
              v.description('Rsyslog server IP address or hostname'),
            ),
            ca: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded CA certificate'),
            ),
            cert: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(16384)),
              v.description('PEM encoded client certificate'),
            ),
            tls: v.pipe(v.boolean(), v.description('Require TLS')),
            port: v.pipe(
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
                v.maxValue(65535n),
              ),
              v.description('Rsyslog server port'),
            ),
            sd: v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1024)),
              v.description('Structured data block for log message'),
            ),
            'max-message-size': v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
                v.minValue(2048n),
                v.maxValue(2147483647n),
              ),
              v.description('Rsyslog max message size'),
            ),
          }),
        ),
      ),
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
