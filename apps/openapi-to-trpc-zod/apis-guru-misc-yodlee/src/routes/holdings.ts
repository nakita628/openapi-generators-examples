import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HoldingAssetClassificationListResponseSchema,
  HoldingResponseSchema,
  HoldingSecuritiesResponseSchema,
  HoldingTypeListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const holdingsRouter = t.router({
  getHoldings: t.procedure
    .input(
      z.object({
        accountId: z.string().exactOptional(),
        'assetClassification.classificationType': z.string().exactOptional(),
        classificationValue: z.string().exactOptional(),
        include: z.string().exactOptional(),
        providerAccountId: z.string().exactOptional(),
      }),
    )
    .output(HoldingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsAssetClassificationList: t.procedure
    .output(HoldingAssetClassificationListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHoldingsHoldingTypeList: t.procedure.output(HoldingTypeListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHoldingsSecurities: t.procedure
    .input(z.object({ holdingId: z.string().exactOptional() }))
    .output(HoldingSecuritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
