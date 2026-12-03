import { os } from '@orpc/server'
import {
  LinkDeliveryCreateRequestSchema,
  LinkDeliveryCreateResponseSchema,
  LinkDeliveryGetRequestSchema,
  LinkDeliveryGetResponseSchema,
} from '../components'

export const postLinkDeliveryCreate = os
  .route({
    method: 'POST',
    path: '/link_delivery/create',
    tags: ['plaid'],
    summary: 'Create Link Delivery session',
    description: 'Use the `/link_delivery/create` endpoint to create a Link Delivery session.',
  })
  .input(LinkDeliveryCreateRequestSchema)
  .output(LinkDeliveryCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLinkDeliveryGet = os
  .route({
    method: 'POST',
    path: '/link_delivery/get',
    tags: ['plaid'],
    summary: 'Get Link Delivery session',
    description:
      'Use the `/link_delivery/get` endpoint to get the status of a Link Delivery session.',
  })
  .input(LinkDeliveryGetRequestSchema)
  .output(LinkDeliveryGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
