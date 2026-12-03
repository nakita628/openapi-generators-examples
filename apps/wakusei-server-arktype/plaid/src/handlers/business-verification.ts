import { os } from '@orpc/server'
import {
  BusinessVerificationCreateRequestSchema,
  BusinessVerificationCreateResponseSchema,
  BusinessVerificationGetRequestSchema,
  BusinessVerificationGetResponseSchema,
} from '../components'

export const postBusinessVerificationGet = os
  .route({
    method: 'POST',
    path: '/business_verification/get',
    tags: ['plaid'],
    summary: 'Get a Business Verification',
    description: 'Retrieve the current state of a specific business verification.',
  })
  .input(BusinessVerificationGetRequestSchema)
  .output(BusinessVerificationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBusinessVerificationCreate = os
  .route({
    method: 'POST',
    path: '/business_verification/create',
    tags: ['plaid'],
    summary: 'Create a Business Verification',
    description:
      "Create a new business verification to check a business's identity and risk profile.",
  })
  .input(BusinessVerificationCreateRequestSchema)
  .output(BusinessVerificationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
