import { os } from '@orpc/server'

export const postAirtravelCoordinates = os
  .route({
    method: 'POST',
    path: '/airtravelCoordinates',
    tags: ['AirtravelCoordinates'],
    summary: 'airtravelCoordinates',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelCoordinatesConfirmCarbonOffset = os
  .route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmCarbonOffset',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmCarbonOffset',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelCoordinatesConfirmPayment = os
  .route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmPayment',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelCoordinatesConfirmPlanting = os
  .route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmPlanting',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmPlanting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelCoordinatesConfirmTransaction = os
  .route({
    method: 'PATCH',
    path: '/airtravelCoordinates/confirmTransaction',
    tags: ['AirtravelCoordinates'],
    summary: 'confirmTransaction',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
