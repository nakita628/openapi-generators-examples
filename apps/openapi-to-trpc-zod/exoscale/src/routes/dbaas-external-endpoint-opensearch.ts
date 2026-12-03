import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DbaasEndpointOpensearchOutputSchema, OperationSchema } from '../components'

const t = initTRPC.create()

export const dbaasExternalEndpointOpensearchRouter = t.router({
  getDbaasExternalEndpointOpensearchEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(DbaasEndpointOpensearchOutputSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDbaasExternalEndpointOpensearchEndpointId: t.procedure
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
              .meta({ description: 'OpenSearch connection URL' })
              .exactOptional(),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'OpenSearch index prefix' })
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
              .meta({ description: 'OpenSearch request timeout limit' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDbaasExternalEndpointOpensearchEndpointId: t.procedure
    .input(z.object({ 'endpoint-id': z.uuid() }))
    .output(OperationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDbaasExternalEndpointOpensearchName: t.procedure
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
            url: z.string().min(12).max(2048).meta({ description: 'OpenSearch connection URL' }),
            'index-prefix': z
              .string()
              .regex(/^[a-z0-9][a-z0-9-_.]+$/)
              .min(1)
              .max(1000)
              .meta({ description: 'OpenSearch index prefix' }),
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
              .meta({ description: 'OpenSearch request timeout limit' })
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
