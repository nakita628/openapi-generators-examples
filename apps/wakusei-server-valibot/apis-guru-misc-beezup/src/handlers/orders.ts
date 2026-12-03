import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AccountSynchronizationListSchema,
  BatchOrderOperationResponseSchema,
  ChangeOrderListRequestItemSchema,
  ChangeOrderListRequestItemV2Schema,
  ChangeOrderReportingSchema,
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

export const postOrdersV3BatchesChangeOrders = os
  .route({
    method: 'POST',
    path: '/orders/v3/batches/changeOrders',
    tags: ['Marketplaces - Orders V3 - Batches'],
    summary:
      'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
    description:
      'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(
    v.object({
      userName: v.string(),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      changeOrders: v.pipe(
        v.array(ChangeOrderListRequestItemSchema),
        v.description('The change order operations'),
      ),
    }),
  )
  .output(BatchOrderOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3BatchesChangeOrdersChangeOrderType = os
  .route({
    method: 'POST',
    path: '/orders/v3/batches/changeOrders/{changeOrderType}',
    tags: ['Marketplaces - Orders V3 - Batches'],
    summary:
      'Send a batch of operations to change your marketplace Order information: accept, ship, etc.  (max 100 items per call)',
    description:
      'The purpose of this operation is to reduce the amount of request to the API. \nMax 100 items per call.\n',
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(
    v.object({
      changeOrderType: v.string(),
      userName: v.string(),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      changeOrders: v.pipe(
        v.array(ChangeOrderListRequestItemV2Schema),
        v.description('The change order operations'),
      ),
    }),
  )
  .output(BatchOrderOperationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3BatchesClearMerchantOrderInfos = os
  .route({
    method: 'POST',
    path: '/orders/v3/batches/clearMerchantOrderInfos',
    tags: ['Marketplaces - Orders V3 - Batches'],
    summary:
      "Send a batch of operations to clear an Order's merchant information (max 100 items per call)",
    description: 'The purpose of this operation is to reduce the amount of request to the API.',
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(
    v.object({
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3BatchesSetMerchantOrderInfos = os
  .route({
    method: 'POST',
    path: '/orders/v3/batches/setMerchantOrderInfos',
    tags: ['Marketplaces - Orders V3 - Batches'],
    summary:
      "Send a batch of operations to set an Order's merchant information  (max 100 items per call)",
    description: 'The purpose of this operation is to reduce the amount of request to the API.',
    successStatus: 202,
    successDescription:
      'Succesfully received and processed batched operations. Please check response to see the status per operation.',
  })
  .input(
    v.object({
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3Harvest = os
  .route({
    method: 'POST',
    path: '/orders/v3/harvest',
    tags: ['Marketplaces - Orders V3 - Global'],
    summary: 'Send harvest request to all your marketplaces',
    successStatus: 202,
    successDescription: 'Successfully sent harvest request to all marketplaces',
  })
  .input(v.object({ storeId: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3ListFull = os
  .route({
    method: 'POST',
    path: '/orders/v3/list/full',
    tags: ['Marketplaces - Orders V3 - List'],
    summary: 'Get a paginated list of all Orders with all Order and Order Item(s) properties',
    description:
      'The purpose of this operation is to reduce the amount of request to the API.\\\n\\\nPrevious implmentation of this feature only returned a partial (light) version of the Orders. The purpose of this API is to reduce the number of incoming requests by returning the complete (full) Order and Order Item(s) properties.\n',
    successDescription: 'Successfully fetched the full list of Orders',
  })
  .input(OrderListRequestSchema)
  .output(OrderListFullWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3ListLight = os
  .route({
    method: 'POST',
    path: '/orders/v3/list/light',
    tags: ['Marketplaces - Orders V3 - List'],
    summary: 'Get a paginated list of all Orders without details',
    successDescription: 'Successfully fetched the list of Orders',
  })
  .input(OrderListRequestSchema)
  .output(OrderListLightWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersV3LovOrderManagementReadyMarketplaceBusinessCode = os
  .route({
    method: 'GET',
    path: '/orders/v3/lov/orderManagementReadyMarketplaceBusinessCode',
    tags: ['Marketplaces - Orders V3 - Global'],
    description: 'Get the list of MarketplaceBusinessCode ready for Order Management',
    successDescription: 'Successfully fetched current synchronization status',
  })
  .input(
    v.object({
      storeIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(OMReadyMarketplaceBusinessCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersV3Status = os
  .route({
    method: 'GET',
    path: '/orders/v3/status',
    tags: ['Marketplaces - Orders V3 - Global'],
    description: 'Get current synchronization status between your marketplaces and BeezUP accounts',
    successDescription:
      'Successfully fetched the list of MarketplaceBusinessCode ready for Order Management',
  })
  .input(
    v.object({
      storeIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(AccountSynchronizationListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdHarvest = os
  .route({
    method: 'POST',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/harvest',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: 'Send harvest request for an Account',
    successStatus: 202,
    successDescription: 'Successfully sent Order harvest request',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      marketplaceOrderId: v.optional(v.string()),
      beezUPOrderId: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderId = os
  .route({
    method: 'GET',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: 'Get full Order and Order Item(s) properties',
    successDescription: 'Successfully fetched Order and Order Item(s) properties',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrderWithLinksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdClearMerchantOrderInfo = os
  .route({
    method: 'POST',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/clearMerchantOrderInfo',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: "Clear an Order's merchant information",
    successStatus: 202,
    successDescription: 'Clear Order merchant order info accepted',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHarvest = os
  .route({
    method: 'POST',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/harvest',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: 'Send harvest request for a single Order',
    successStatus: 202,
    successDescription: 'Successfully sent Order harvest request',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistory = os
  .route({
    method: 'GET',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: "Get an Order's harvest and change history",
    successDescription: 'Successfully fetched Order history',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(OrderHistorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdHistoryOrderChangeExecutionUUID =
  os
    .route({
      method: 'GET',
      path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/history/{orderChangeExecutionUUID}',
      tags: ['Marketplaces - Orders V3 - Order'],
      summary: 'Get the order change reporting',
      description: 'This operation will help you to know the status of your order change operation',
      successDescription: 'Successfully fetched Order change reporting',
    })
    .input(
      v.object({
        marketplaceTechnicalCode: v.string(),
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdSetMerchantOrderInfo = os
  .route({
    method: 'POST',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/setMerchantOrderInfo',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: "Set an Order's merchant information",
    successStatus: 202,
    successDescription: 'Set Order merchant order info accepted',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
      order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
      order_MerchantOrderId: OrderMerchantOrderIdSchema,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrdersV3MarketplaceTechnicalCodeAccountIdBeezUPOrderIdChangeOrderType = os
  .route({
    method: 'POST',
    path: '/orders/v3/{marketplaceTechnicalCode}/{accountId}/{beezUPOrderId}/{changeOrderType}',
    tags: ['Marketplaces - Orders V3 - Order'],
    summary: 'Change your marketplace Order Information (accept, ship, etc.)',
    successStatus: 202,
    successDescription: 'Order change request accepted',
  })
  .input(
    v.object({
      marketplaceTechnicalCode: v.string(),
      accountId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      beezUPOrderId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      changeOrderType: v.string(),
      userName: v.string(),
      testMode: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
