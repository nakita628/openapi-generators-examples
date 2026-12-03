import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountSynchronizationListSchema,
  BatchOrderOperationResponseSchema,
  ChangeOrderListRequestItemSchema,
  ChangeOrderListRequestItemV2Schema,
  ChangeOrderReportingSchema,
  ChangeOrderRequestSchema,
  OMReadyMarketplaceBusinessCodeResponseSchema,
  OrderHistorySchema,
  OrderIdentifierSchema,
  OrderListFullWithLinksSchema,
  OrderListLightWithLinksSchema,
  OrderListRequestSchema,
  OrderMerchantECommerceSoftwareNameSchema,
  OrderMerchantECommerceSoftwareVersionSchema,
  OrderMerchantOrderIdSchema,
  OrderWithLinksSchema,
  SetMerchantOrderInfoListRequestItemSchema,
} from '../components'

const t = initTRPC.create()

export const ordersRouter = t.router({
  postOrdersV3BatchesChangeOrders: t.procedure
    .input(
      z.object({
        userName: z.string(),
        testMode: z.boolean().default(false).exactOptional(),
        changeOrders: z
          .array(ChangeOrderListRequestItemSchema)
          .meta({ description: 'The change order operations' }),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      z.object({
        userName: z.string(),
        testMode: z.boolean().default(false).exactOptional(),
        changeOrderType: z.string(),
        changeOrders: z
          .array(ChangeOrderListRequestItemV2Schema)
          .meta({ description: 'The change order operations' }),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesClearMerchantOrderInfos: t.procedure
    .input(
      z.object({
        testMode: z.boolean().default(false).exactOptional(),
        orders: z
          .array(OrderIdentifierSchema)
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            examples: [
              [
                { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
              ],
            ],
          }),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesSetMerchantOrderInfos: t.procedure
    .input(
      z.object({
        testMode: z.boolean().default(false).exactOptional(),
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        orders: z
          .array(SetMerchantOrderInfoListRequestItemSchema)
          .min(1)
          .max(100)
          .refine((val) => new Set(val).size === val.length)
          .meta({
            examples: [
              [
                {
                  accountId: '1234',
                  beezUPOrderId: '8D47FF1427A26B064ca98e95f644361ada5a5be0bbb3b53',
                  marketplaceTechnicalCode: 'Amazon',
                  order_MerchantOrderId: 'BX1234',
                },
                {
                  accountId: '5678',
                  beezUPOrderId: '8D47FF149F213D055f26e3c413e4c9ba5c5cfda460547a4',
                  marketplaceTechnicalCode: 'Amazon',
                  order_MerchantOrderId: 'BX5678',
                },
                {
                  accountId: '9876',
                  beezUPOrderId: '8D47FF150217B60bdec05ab61c445d1a59e3da050b52823',
                  marketplaceTechnicalCode: 'Ebay',
                  order_MerchantOrderId: 'BX9876',
                },
              ],
            ],
          }),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3Harvest: t.procedure
    .input(z.object({ storeId: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3ListFull: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListFullWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3ListLight: t.procedure
    .input(OrderListRequestSchema)
    .output(OrderListLightWithLinksSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode: t.procedure
    .input(z.object({ storeIds: z.array(z.string()).exactOptional() }))
    .output(OMReadyMarketplaceBusinessCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3Status: t.procedure
    .input(z.object({ storeIds: z.array(z.string()).exactOptional() }))
    .output(AccountSynchronizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        marketplaceOrderId: z.string().exactOptional(),
        beezUPOrderId: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .output(OrderWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
        testMode: z.boolean().default(false).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
      }),
    )
    .output(OrderHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID:
    t.procedure
      .input(
        z.object({
          marketplaceTechnicalCode: z.string(),
          accountId: z.int32(),
          beezUPOrderId: z.uuid(),
          orderChangeExecutionUUID: z.string(),
        }),
      )
      .output(ChangeOrderReportingSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
        testMode: z.boolean().default(false).exactOptional(),
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        order_MerchantOrderId: OrderMerchantOrderIdSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType: t.procedure
    .input(
      z.object({
        marketplaceTechnicalCode: z.string(),
        accountId: z.int32(),
        beezUPOrderId: z.uuid(),
        changeOrderType: z.string(),
        userName: z.string(),
        testMode: z.boolean().default(false).exactOptional(),
        body: ChangeOrderRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
