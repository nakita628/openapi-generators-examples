import { os } from '@orpc/server'
import { AirtravelMultilegRequestSchema } from '../components'

export const postAirtravelMultileg = os
  .route({
    method: 'POST',
    path: '/airtravelMultileg',
    tags: ['airtravelMultileg'],
    summary: 'airtravelMultileg',
  })
  .input(AirtravelMultilegRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelMultilegConfirmCarbonOffset = os
  .route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmCarbonOffset',
    tags: ['airtravelMultileg'],
    summary: 'confirmCarbonOffset',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelMultilegConfirmPayment = os
  .route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmPayment',
    tags: ['airtravelMultileg'],
    summary: 'confirmPayment',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelMultilegConfirmPlanting = os
  .route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmPlanting',
    tags: ['airtravelMultileg'],
    summary: 'confirmPlanting',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAirtravelMultilegConfirmTransaction = os
  .route({
    method: 'PATCH',
    path: '/airtravelMultileg/confirmTransaction',
    tags: ['airtravelMultileg'],
    summary: 'confirmTransaction',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
