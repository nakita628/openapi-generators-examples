import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BoardingTokenResponseSchema,
  PaymentsAppResponseSchema,
  SubMerchantDataSchema,
} from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  postMerchantsMerchantIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        boardingRequestToken: v.pipe(v.string(), v.description('The boardingToken request token.')),
        subMerchantData: v.optional(
          v.pipe(SubMerchantDataSchema, v.description('Data of the sub-merchant.')),
        ),
      }),
    )
    .output(BoardingTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentsApps: t.procedure
    .input(
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        statuses: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          10,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(PaymentsAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke: t.procedure
    .input(
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        installationId: v.pipe(v.string(), v.minCodePoints(1)),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        storeId: v.pipe(v.string(), v.minCodePoints(1)),
        boardingRequestToken: v.pipe(v.string(), v.description('The boardingToken request token.')),
        subMerchantData: v.optional(
          v.pipe(SubMerchantDataSchema, v.description('Data of the sub-merchant.')),
        ),
      }),
    )
    .output(BoardingTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresStoreIdPaymentsApps: t.procedure
    .input(
      v.object({
        merchantId: v.pipe(v.string(), v.minCodePoints(1)),
        storeId: v.pipe(v.string(), v.minCodePoints(1)),
        statuses: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.maxValue(100),
          ),
          10,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          0n,
        ),
      }),
    )
    .output(PaymentsAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
