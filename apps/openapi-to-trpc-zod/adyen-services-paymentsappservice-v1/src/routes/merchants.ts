import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BoardingTokenResponseSchema,
  PaymentsAppResponseSchema,
  SubMerchantDataSchema,
} from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  postMerchantsMerchantIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      z.object({
        merchantId: z.string().min(1),
        boardingRequestToken: z.string().meta({ description: 'The boardingToken request token.' }),
        subMerchantData: SubMerchantDataSchema.meta({
          description: 'Data of the sub-merchant.',
        }).exactOptional(),
      }),
    )
    .output(BoardingTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdPaymentsApps: t.procedure
    .input(
      z.object({
        merchantId: z.string().min(1),
        statuses: z.string().exactOptional(),
        limit: z.int32().max(100).default(10).exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(PaymentsAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdPaymentsAppsInstallationIdRevoke: t.procedure
    .input(z.object({ merchantId: z.string().min(1), installationId: z.string().min(1) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingToken: t.procedure
    .input(
      z.object({
        merchantId: z.string().min(1),
        storeId: z.string().min(1),
        boardingRequestToken: z.string().meta({ description: 'The boardingToken request token.' }),
        subMerchantData: SubMerchantDataSchema.meta({
          description: 'Data of the sub-merchant.',
        }).exactOptional(),
      }),
    )
    .output(BoardingTokenResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantIdStoresStoreIdPaymentsApps: t.procedure
    .input(
      z.object({
        merchantId: z.string().min(1),
        storeId: z.string().min(1),
        statuses: z.string().exactOptional(),
        limit: z.int32().max(100).default(10).exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(0n)
          .exactOptional(),
      }),
    )
    .output(PaymentsAppResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
