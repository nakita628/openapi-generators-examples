import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasEndpointElasticsearchOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointElasticsearchRouter = t.router({
  getDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointElasticsearchOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(
      z.object({
        'endpoint-id': z.uuid(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z
              .string()
              .min(12)
              .max(2048)
              .meta({ description: 'Elasticsearch connection URL' })
              .exactOptional(),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'Elasticsearch index prefix' })
              .exactOptional(),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'Elasticsearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointElasticsearchEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointElasticsearchName: t.procedure
    .input(
      z.object({
        name: z.string(),
        settings: z
          .object({
            ca: z
              .string()
              .max(16384)
              .meta({ description: 'PEM encoded CA certificate' })
              .exactOptional(),
            url: z.string().min(12).max(2048).meta({ description: 'Elasticsearch connection URL' }),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'Elasticsearch index prefix' }),
            'index-days-max': z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(1n).max(10000n))
              .meta({ description: 'Maximum number of days of logs to keep' })
              .exactOptional(),
            timeout: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64().min(10n).max(120n))
              .meta({ description: 'Elasticsearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
