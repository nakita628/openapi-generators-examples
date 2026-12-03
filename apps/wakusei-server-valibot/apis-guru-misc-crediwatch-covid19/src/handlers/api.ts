import { os } from '@orpc/server'
import * as v from 'valibot'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from '../components'

export const getApiV1StatusCall = os
  .route({
    method: 'GET',
    path: '/api/v1/status/call',
    summary: 'Status Call',
    successDescription: 'Successful Response',
  })
  .input(v.object({ query: v.string() }))
  .output(StatusCallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1StatusSku = os
  .route({
    method: 'GET',
    path: '/api/v1/status/sku',
    summary: 'Status Sku',
    successDescription: 'Successful Response',
  })
  .input(v.object({ query: v.string() }))
  .output(StatusCallSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VerifyName = os
  .route({
    method: 'GET',
    path: '/api/v1/verify/name',
    summary: 'Verify Name',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({ query: v.string(), state: v.optional(v.string()), city: v.optional(v.string()) }),
  )
  .output(VerifyNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VerifyPhone = os
  .route({
    method: 'GET',
    path: '/api/v1/verify/phone',
    summary: 'Verify Business',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      query: v.string(),
      locking_period: v.optional(v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 }))),
    }),
  )
  .output(VerifyPhoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1VerifySku = os
  .route({
    method: 'GET',
    path: '/api/v1/verify/sku',
    summary: 'Verify Sku',
    successDescription: 'Successful Response',
  })
  .input(
    v.object({
      query: v.string(),
      locking_period: v.optional(v.pipe(v.optional(v.any(), '24'), v.metadata({ default: 24 }))),
    }),
  )
  .output(VerifyPhoneSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
