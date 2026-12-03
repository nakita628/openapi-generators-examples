import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          accountId: v.string(),
          'assetClassification.classificationType': v.string(),
          classificationValue: v.string(),
          include: v.string(),
          providerAccountId: v.string(),
        }),
      ),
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
    .input(v.partial(v.object({ holdingId: v.string() })))
    .output(HoldingSecuritiesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
