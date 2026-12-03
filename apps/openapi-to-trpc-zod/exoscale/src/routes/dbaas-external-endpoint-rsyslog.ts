import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DbaasExternalEndpointRsyslogOutputSchema,
  EnumRsyslogFormatSchema,
  OperationSchema,
} from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointRsyslogRouter = t.router({
  postDbaasExternalEndpointRsyslogName: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasExternalEndpointRsyslogOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointRsyslogEndpointId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointRsyslogEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
