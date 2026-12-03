import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        userName: v.string(),
        testMode: v.optional(v.boolean(), false),
        changeOrders: v.pipe(
          v.array(ChangeOrderListRequestItemSchema),
          v.description('The change order operations'),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesChangeOrdersChangeOrderType: t.procedure
    .input(
      v.object({
        userName: v.string(),
        testMode: v.optional(v.boolean(), false),
        changeOrderType: v.string(),
        changeOrders: v.pipe(
          v.array(ChangeOrderListRequestItemV2Schema),
          v.description('The change order operations'),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesClearMerchantOrderInfos: t.procedure
    .input(
      v.object({
        testMode: v.optional(v.boolean(), false),
        orders: v.pipe(
          v.pipe(
            v.array(OrderIdentifierSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.metadata({
            examples: [
              [
                { accountId: '1234', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '5678', beezUPOrderId: '0', marketplaceTechnicalCode: 'Amazon' },
                { accountId: '9876', beezUPOrderId: '0', marketplaceTechnicalCode: 'Ebay' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3BatchesSetMerchantOrderInfos: t.procedure
    .input(
      v.object({
        testMode: v.optional(v.boolean(), false),
        order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
        order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
        orders: v.pipe(
          v.pipe(
            v.array(SetMerchantOrderInfoListRequestItemSchema),
            v.minLength(1),
            v.maxLength(100),
            v.check((input) => new Set(input).size === input.length),
          ),
          v.metadata({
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
        ),
      }),
    )
    .output(BatchOrderOperationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3Harvest: t.procedure
    .input(v.partial(v.object({ storeId: v.string() })))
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
    .input(v.partial(v.object({ storeIds: v.array(v.string()) })))
    .output(OMReadyMarketplaceBusinessCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3Status: t.procedure
    .input(v.partial(v.object({ storeIds: v.array(v.string()) })))
    .output(AccountSynchronizationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        marketplaceOrderId: v.optional(v.string()),
        beezUPOrderId: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OrderWithLinksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  headOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        testMode: v.optional(v.boolean(), false),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(OrderHistorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID:
    t.procedure
      .input(
        v.object({
          marketplaceTechnicalCode: v.string(),
          accountId: v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          beezUPOrderId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          orderChangeExecutionUUID: v.string(),
        }),
      )
      .output(ChangeOrderReportingSchema)
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo: t.procedure
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        testMode: v.optional(v.boolean(), false),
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
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        beezUPOrderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        changeOrderType: v.string(),
        userName: v.string(),
        testMode: v.optional(v.boolean(), false),
        body: ChangeOrderRequestSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
