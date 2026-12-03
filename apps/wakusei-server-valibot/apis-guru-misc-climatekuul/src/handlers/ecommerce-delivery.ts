import { os } from '@orpc/server'

export const postEcommerceDelivery = os
  .route({
    method: 'POST',
    path: '/ecommerceDelivery',
    tags: ['EcommerceDelivery'],
    summary: 'ecommerceDelivery',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEcommerceDeliveryConfirmCarbonOffset = os
  .route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmCarbonOffset',
    tags: ['EcommerceDelivery'],
    summary: 'confirmCarbonOffset',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEcommerceDeliveryConfirmPayment = os
  .route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmPayment',
    tags: ['EcommerceDelivery'],
    summary: 'confirmPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEcommerceDeliveryConfirmPlanting = os
  .route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmPlanting',
    tags: ['EcommerceDelivery'],
    summary: 'confirmPlanting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEcommerceDeliveryConfirmTransaction = os
  .route({
    method: 'PATCH',
    path: '/ecommerceDelivery/confirmTransaction',
    tags: ['EcommerceDelivery'],
    summary: 'confirmTransaction',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
