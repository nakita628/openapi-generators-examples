import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string(),
      settings: z
        .object({
          format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }),
          key: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded client key' })
            .exactOptional(),
          logline: z
            .string()
            .regex(/^[ -~\t]+$/)
            .min(1)
            .max(512)
            .meta({ description: 'Custom syslog message format' })
            .exactOptional(),
          server: z
            .string()
            .min(4)
            .max(255)
            .meta({ description: 'Rsyslog server IP address or hostname' }),
          ca: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded CA certificate' })
            .exactOptional(),
          cert: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded client certificate' })
            .exactOptional(),
          tls: z.boolean().meta({ description: 'Require TLS' }),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Rsyslog server port' }),
          sd: z
            .string()
            .max(1024)
            .meta({ description: 'Structured data block for log message' })
            .exactOptional(),
          'max-message-size': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(2048n).max(2147483647n))
            .meta({ description: 'Rsyslog max message size' })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ 'endpoint-id': z.uuid() }))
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
    z.object({
      'endpoint-id': z.uuid(),
      settings: z
        .object({
          format: EnumRsyslogFormatSchema.meta({ description: 'Message format' }).exactOptional(),
          key: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded client key' })
            .exactOptional(),
          logline: z
            .string()
            .regex(/^[ -~\t]+$/)
            .min(1)
            .max(512)
            .meta({ description: 'Custom syslog message format' })
            .exactOptional(),
          server: z
            .string()
            .min(4)
            .max(255)
            .meta({ description: 'Rsyslog server IP address or hostname' })
            .exactOptional(),
          ca: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded CA certificate' })
            .exactOptional(),
          cert: z
            .string()
            .max(16384)
            .meta({ description: 'PEM encoded client certificate' })
            .exactOptional(),
          tls: z.boolean().meta({ description: 'Require TLS' }).exactOptional(),
          port: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n).max(65535n))
            .meta({ description: 'Rsyslog server port' })
            .exactOptional(),
          sd: z
            .string()
            .max(1024)
            .meta({ description: 'Structured data block for log message' })
            .exactOptional(),
          'max-message-size': z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(2048n).max(2147483647n))
            .meta({ description: 'Rsyslog max message size' })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ 'endpoint-id': z.uuid() }))
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
