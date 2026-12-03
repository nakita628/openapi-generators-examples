import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from './components'

export const contract = {
  getApiV1StatusCall: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/call',
      summary: 'Status Call',
      successDescription: 'Successful Response',
    })
    .input(v.object({ query: v.string() }))
    .output(StatusCallSchema),
  getApiV1StatusSku: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/sku',
      summary: 'Status Sku',
      successDescription: 'Successful Response',
    })
    .input(v.object({ query: v.string() }))
    .output(StatusCallSchema),
  getApiV1VerifyName: oc
    .route({
      method: 'GET',
      path: '/api/v1/verify/name',
      summary: 'Verify Name',
      successDescription: 'Successful Response',
    })
    .input(
      v.object({ query: v.string(), state: v.optional(v.string()), city: v.optional(v.string()) }),
    )
    .output(VerifyNameSchema),
  getApiV1VerifyPhone: oc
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
    .output(VerifyPhoneSchema),
  getApiV1VerifySku: oc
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
    .output(VerifyPhoneSchema),
}
