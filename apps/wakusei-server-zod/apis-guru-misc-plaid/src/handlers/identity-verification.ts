import { os } from '@orpc/server'
import {
  IdentityVerificationCreateRequestSchema,
  IdentityVerificationCreateResponseSchema,
  IdentityVerificationGetRequestSchema,
  IdentityVerificationGetResponseSchema,
  IdentityVerificationListRequestSchema,
  IdentityVerificationListResponseSchema,
  IdentityVerificationRetryRequestSchema,
  IdentityVerificationRetryResponseSchema,
} from '../components'

export const postIdentityVerificationCreate = os
  .route({
    method: 'POST',
    path: '/identity_verification/create',
    tags: ['plaid'],
    summary: 'Create a new identity verification',
    description:
      'Create a new Identity Verification for the user specified by the `client_user_id` field. The requirements and behavior of the verification are determined by the `template_id` provided.\nIf you don\'t know whether the associated user already has an active Identity Verification, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and `template_id`. If an Identity Verification is found, it will be returned unmodified with an `200 OK` HTTP status code.\n',
  })
  .input(IdentityVerificationCreateRequestSchema)
  .output(IdentityVerificationCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityVerificationGet = os
  .route({
    method: 'POST',
    path: '/identity_verification/get',
    tags: ['plaid'],
    summary: 'Retrieve Identity Verification',
    description: 'Retrieve a previously created identity verification.',
  })
  .input(IdentityVerificationGetRequestSchema)
  .output(IdentityVerificationGetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityVerificationList = os
  .route({
    method: 'POST',
    path: '/identity_verification/list',
    tags: ['plaid'],
    summary: 'List Identity Verifications',
    description: 'Filter and list Identity Verifications created by your account',
  })
  .input(IdentityVerificationListRequestSchema)
  .output(IdentityVerificationListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityVerificationRetry = os
  .route({
    method: 'POST',
    path: '/identity_verification/retry',
    tags: ['plaid'],
    summary: 'Retry an Identity Verification',
    description: 'Allow a customer to retry their identity verification',
  })
  .input(IdentityVerificationRetryRequestSchema)
  .output(IdentityVerificationRetryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
