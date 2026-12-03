import { os } from '@orpc/server'

export const postUrbanDelivery = os
  .route({
    method: 'POST',
    path: '/urbanDelivery',
    tags: ['UrbanDelivery'],
    summary: 'urbanDelivery',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUrbanDeliveryConfirmCarbonOffset = os
  .route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmCarbonOffset',
    tags: ['UrbanDelivery'],
    summary: 'confirmCarbonOffset',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUrbanDeliveryConfirmPayment = os
  .route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmPayment',
    tags: ['UrbanDelivery'],
    summary: 'confirmPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUrbanDeliveryConfirmPlanting = os
  .route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmPlanting',
    tags: ['UrbanDelivery'],
    summary: 'confirmPlanting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUrbanDeliveryConfirmTransaction = os
  .route({
    method: 'PATCH',
    path: '/urbanDelivery/confirmTransaction',
    tags: ['UrbanDelivery'],
    summary: 'confirmTransaction',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
