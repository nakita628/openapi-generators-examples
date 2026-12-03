import { os } from '@orpc/server'
import * as z from 'zod'

export const postPriceSheet = os
  .route({
    method: 'POST',
    path: '/price-sheet',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Save Price',
    description:
      'Save price. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
  })
  .input(z.object({ an: z.string().meta({ examples: ['{{accountName}}'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceSheetAllPagePageSize = os
  .route({
    method: 'GET',
    path: '/price-sheet/all/{page}/{pageSize}',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Get all paged prices',
    description:
      'Get all paged prices. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
  })
  .input(
    z.object({
      page: z.string(),
      pageSize: z.string(),
      an: z.string().meta({ examples: ['{{accountName}}'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPriceSheetContext = os
  .route({
    method: 'POST',
    path: '/price-sheet/context',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Get Price by context',
    description:
      'Get price by context. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
  })
  .input(
    z.object({
      an: z.string().meta({ examples: ['{{accountName}}'] }),
      id: z.int32(),
      itemId: z.int32(),
      salesChannel: z.int32(),
      sellerId: z.string(),
      validFrom: z.string(),
      validTo: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceSheetSkuId = os
  .route({
    method: 'GET',
    path: '/price-sheet/{skuId}',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Get Price by SKU ID',
    description:
      'Price by SKU ID              \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://developers.vtex.com/docs/api-reference/pricing-api)',
  })
  .input(z.object({ skuId: z.string(), an: z.string().meta({ examples: ['{{accountName}}'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePriceSheetSkuId = os
  .route({
    method: 'DELETE',
    path: '/price-sheet/{skuId}',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Delete Price by SKU Id',
    description:
      'Delete all prices from an SKU. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
  })
  .input(z.object({ skuId: z.string(), an: z.string().meta({ examples: ['{{accountName}}'] }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPriceSheetSkuIdTradePolicy = os
  .route({
    method: 'GET',
    path: '/price-sheet/{skuId}/{tradePolicy}',
    tags: ['Prices (Legacy - v1)'],
    summary: 'Get Price by SKU ID and Trade Policy',
    description:
      'Retrieve price by SKU ID and Trade Policy. \n> If your account is using Pricing v2, you should avoid using these routes. Please refer directly to the [Pricing v2 API](https://documenter.getpostman.com/view/101975/vtex-pricing-api/6YsWxKT) \n\n> If you are still using Pricing v1, please [check if your store is able to migrate to take advantage of many more features](https://help.vtex.com/en/faq/how-to-migrate-a-store-to-pricing-v2)',
  })
  .input(
    z.object({
      skuId: z.string(),
      tradePolicy: z.string(),
      an: z.string().meta({ examples: ['{{accountName}}'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
