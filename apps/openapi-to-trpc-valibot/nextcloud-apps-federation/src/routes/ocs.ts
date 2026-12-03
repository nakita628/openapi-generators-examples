import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsFederationApiV1SharedSecret: t.procedure
    .input(v.object({ url: v.string(), token: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ sharedSecret: v.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFederationApiV1RequestSharedSecret: t.procedure
    .input(
      v.object({
        url: v.pipe(v.string(), v.description('URL of the server')),
        token: v.pipe(v.string(), v.description('Token of the server')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpCloudSharedSecret: t.procedure
    .input(v.object({ url: v.string(), token: v.string() }))
    .output(
      v.object({
        ocs: v.object({ meta: OCSMetaSchema, data: v.object({ sharedSecret: v.string() }) }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpCloudSharedSecret: t.procedure
    .input(
      v.object({
        url: v.pipe(v.string(), v.description('URL of the server')),
        token: v.pipe(v.string(), v.description('Token of the server')),
      }),
    )
    .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsFederationTrustedServers: t.procedure
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.array(
            v.object({
              id: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              status: v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              url: v.string(),
            }),
          ),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsFederationTrustedServers: t.procedure
    .input(v.object({ url: v.pipe(v.string(), v.description('The URL of the server to add')) }))
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            message: v.string(),
            url: v.string(),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsFederationTrustedServersId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    )
    .output(
      v.object({
        ocs: v.object({
          meta: OCSMetaSchema,
          data: v.object({
            id: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
