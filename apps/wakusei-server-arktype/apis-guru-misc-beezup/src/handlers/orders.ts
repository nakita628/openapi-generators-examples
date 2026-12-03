import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      userName: type('string'),
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      changeOrders: type(ChangeOrderListRequestItemSchema)
        .array()
        .describe('The change order operations'),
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
    type({
      changeOrderType: type('string'),
      userName: type('string'),
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      changeOrders: type(ChangeOrderListRequestItemV2Schema)
        .array()
        .describe('The change order operations'),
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
    type({
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      orders: type(type(OrderIdentifierSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
    type({
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      order_MerchantECommerceSoftwareName: OrderMerchantECommerceSoftwareNameSchema,
      order_MerchantECommerceSoftwareVersion: OrderMerchantECommerceSoftwareVersionSchema,
      orders: type(type(SetMerchantOrderInfoListRequestItemSchema).array())
        .and(type('1 <= unknown[] <= 100'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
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
  .input(type({ 'storeId?': type('string') }))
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
    type({
      'storeIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      'storeIds?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'marketplaceOrderId?': type('string'),
      'beezUPOrderId?': type('string'),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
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
      type({
        marketplaceTechnicalCode: type('string'),
        accountId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        beezUPOrderId: type('string.uuid'),
        orderChangeExecutionUUID: type('string'),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type({
      marketplaceTechnicalCode: type('string'),
      accountId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      beezUPOrderId: type('string.uuid'),
      changeOrderType: type('string'),
      userName: type('string'),
      'testMode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
