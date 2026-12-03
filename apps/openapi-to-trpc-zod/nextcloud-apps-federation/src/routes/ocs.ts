import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFederationApiV1SharedSecret: t.procedure
    .input(z.object({ url: z.string(), token: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFederationApiV1RequestSharedSecret: t.procedure
    .input(
      z.object({
        url: z.string().meta({ description: 'URL of the server' }),
        token: z.string().meta({ description: 'Token of the server' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudSharedSecret: t.procedure
    .input(z.object({ url: z.string(), token: z.string() }))
    .output(
      z.object({
        ocs: z.object({ meta: OCSMetaSchema, data: z.object({ sharedSecret: z.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharedSecret: t.procedure
    .input(
      z.object({
        url: z.string().meta({ description: 'URL of the server' }),
        token: z.string().meta({ description: 'Token of the server' }),
      }),
    )
    .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFederationTrustedServers: t.procedure
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.array(
            z.object({
              id: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              status: z
                .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                .transform((val) => BigInt(val))
                .pipe(z.int64()),
              url: z.string(),
            }),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFederationTrustedServers: t.procedure
    .input(z.object({ url: z.string().meta({ description: 'The URL of the server to add' }) }))
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
            message: z.string(),
            url: z.string(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFederationTrustedServersId: t.procedure
    .input(
      z.object({
        id: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(
      z.object({
        ocs: z.object({
          meta: OCSMetaSchema,
          data: z.object({
            id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64()),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
