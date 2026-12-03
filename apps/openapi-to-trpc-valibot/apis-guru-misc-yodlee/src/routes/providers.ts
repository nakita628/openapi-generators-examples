import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ProviderDetailResponseSchema,
  ProviderResponseSchema,
  ProvidersCountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(
      v.partial(
        v.object({
          capability: v.string(),
          dataset$filter: v.string(),
          fullAccountNumberFields: v.string(),
          institutionId: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          name: v.string(),
          priority: v.string(),
          providerId: v.string(),
          skip: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          top: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        }),
      ),
    )
    .output(ProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersCount: t.procedure
    .input(
      v.partial(
        v.object({
          capability: v.string(),
          dataset$filter: v.string(),
          fullAccountNumberFields: v.string(),
          name: v.string(),
          priority: v.string(),
        }),
      ),
    )
    .output(ProvidersCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderId: t.procedure
    .input(
      v.object({
        providerId: v.pipe(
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
    .output(ProviderDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
