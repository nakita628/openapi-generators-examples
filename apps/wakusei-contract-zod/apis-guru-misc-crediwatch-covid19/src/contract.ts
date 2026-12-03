import { oc } from '@orpc/contract'
import * as z from 'zod'
import { StatusCallSchema, VerifyNameSchema, VerifyPhoneSchema } from './components'

export const contract = {
  getApiV1StatusCall: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/call',
      summary: 'Status Call',
      successDescription: 'Successful Response',
    })
    .input(z.object({ query: z.string() }))
    .output(StatusCallSchema),
  getApiV1StatusSku: oc
    .route({
      method: 'GET',
      path: '/api/v1/status/sku',
      summary: 'Status Sku',
      successDescription: 'Successful Response',
    })
    .input(z.object({ query: z.string() }))
    .output(StatusCallSchema),
  getApiV1VerifyName: oc
    .route({
      method: 'GET',
      path: '/api/v1/verify/name',
      summary: 'Verify Name',
      successDescription: 'Successful Response',
    })
    .input(
      z.object({
        query: z.string(),
        state: z.string().exactOptional(),
        city: z.string().exactOptional(),
      }),
    )
    .output(VerifyNameSchema),
  getApiV1VerifyPhone: oc
    .route({
      method: 'GET',
      path: '/api/v1/verify/phone',
      summary: 'Verify Business',
      successDescription: 'Successful Response',
    })
    .input(z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }))
    .output(VerifyPhoneSchema),
  getApiV1VerifySku: oc
    .route({
      method: 'GET',
      path: '/api/v1/verify/sku',
      summary: 'Verify Sku',
      successDescription: 'Successful Response',
    })
    .input(z.object({ query: z.string(), locking_period: z.any().default(24).exactOptional() }))
    .output(VerifyPhoneSchema),
}
