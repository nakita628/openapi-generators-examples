import { os } from '@orpc/server'

export const postRoadDistance = os
  .route({ method: 'POST', path: '/roadDistance', tags: ['RoadDistance'], summary: 'RoadDistance' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoadDistanceConfirmCarbonOffset = os
  .route({
    method: 'PATCH',
    path: '/roadDistance/confirmCarbonOffset',
    tags: ['RoadDistance'],
    summary: 'confirmCarbonOffset',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoadDistanceConfirmPayment = os
  .route({
    method: 'PATCH',
    path: '/roadDistance/confirmPayment',
    tags: ['RoadDistance'],
    summary: 'confirmPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoadDistanceConfirmPlanting = os
  .route({
    method: 'PATCH',
    path: '/roadDistance/confirmPlanting',
    tags: ['RoadDistance'],
    summary: 'confirmPlanting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchRoadDistanceConfirmTransaction = os
  .route({
    method: 'PATCH',
    path: '/roadDistance/confirmTransaction',
    tags: ['RoadDistance'],
    summary: 'confirmTransaction',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
