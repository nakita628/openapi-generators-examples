import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ProviderDetailResponseSchema,
  ProviderResponseSchema,
  ProvidersCountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const providersRouter = t.router({
  getProviders: t.procedure
    .input(
      z.object({
        capability: z.string().exactOptional(),
        dataset$filter: z.string().exactOptional(),
        fullAccountNumberFields: z.string().exactOptional(),
        institutionId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        name: z.string().exactOptional(),
        priority: z.string().exactOptional(),
        providerId: z.string().exactOptional(),
        skip: z.int32().exactOptional(),
        top: z.int32().exactOptional(),
      }),
    )
    .output(ProviderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersCount: t.procedure
    .input(
      z.object({
        capability: z.string().exactOptional(),
        dataset$filter: z.string().exactOptional(),
        fullAccountNumberFields: z.string().exactOptional(),
        name: z.string().exactOptional(),
        priority: z.string().exactOptional(),
      }),
    )
    .output(ProvidersCountResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProvidersProviderId: t.procedure
    .input(
      z.object({
        providerId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .output(ProviderDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
