import { os } from '@orpc/server'
import * as v from 'valibot'

export const postNotificatorSellerIdChangenotificationSkuIdInventory = os
  .route({
    method: 'POST',
    path: '/notificator/{sellerId}/changenotification/{skuId}/inventory',
    tags: ['Notification'],
    summary: 'Notify marketplace of inventory update',
    description:
      'This endpoint is used by *sellers* to notify marketplaces that the inventory level has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new inventory level, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the inventory level of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated inventory  information.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    v.object({
      sellerId: v.optional(v.string(), 'seller123'),
      skuId: v.optional(v.string(), '1234'),
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postNotificatorSellerIdChangenotificationSkuIdPrice = os
  .route({
    method: 'POST',
    path: '/notificator/{sellerId}/changenotification/{skuId}/price',
    tags: ['Notification'],
    summary: 'Notify marketplace of price update',
    description:
      'This endpoint is used by *sellers* to notify marketplaces that the price has changed for one of their SKUs. \n\nThere is no request body in this call, indicating the new price value, for instance. It only notifies a specific marketplace (`accountName`) that a seller (`sellerId`) has changed the price of an SKU (`skuId`). \n\n*Marketplaces* will then call the [fulfillment endpoint](https://developers.vtex.com/vtex-rest-api/reference/fulfillment-simulation) provided in the seller registration form to get the updated price information.',
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    v.object({
      sellerId: v.optional(v.string(), 'seller123'),
      skuId: v.optional(v.string(), '1234'),
      accountName: v.optional(v.string(), 'apiexamples'),
      environment: v.optional(v.string(), 'vtexcommercestable'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
