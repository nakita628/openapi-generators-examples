import { os } from '@orpc/server'
import {
  IdentityVerificationAutofillCreateRequestSchema,
  IdentityVerificationAutofillCreateResponseSchema,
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
    summary: 'Create a new Identity Verification',
    description:
      'Create a new Identity Verification for the user specified by the `client_user_id` and/or `user_id` field. At least one of these two fields must be provided. The requirements and behavior of the verification are determined by the `template_id` provided. If `user_id` is provided, there must be an associated user; otherwise, an error will be returned.\n\n\nIf you don\'t know whether an active Identity Verification exists for a given `client_user_id` and/or `user_id`, you can specify `"is_idempotent": true` in the request body. With idempotency enabled, a new Identity Verification will only be created if one does not already exist for the associated `client_user_id` and/or `user_id`, and `template_id`. If an Identity Verification is found, it will be returned unmodified with a `200 OK` HTTP status code.\n\n\nIf `user_id` is not provided, you can also use this endpoint to supply information you already have collected about the user; if any of these fields are specified, the screens prompting the user to enter them will be skipped during the Link flow. If `user_id` is provided, user information can not be included in the request body. Please use the `/user/update` endpoint to update user data instead.\n',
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
    description: 'Retrieve a previously created Identity Verification.',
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
    description: 'Allow a customer to retry their Identity Verification',
  })
  .input(IdentityVerificationRetryRequestSchema)
  .output(IdentityVerificationRetryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityVerificationAutofillCreate = os
  .route({
    method: 'POST',
    path: '/identity_verification/autofill/create',
    tags: ['plaid'],
    summary: 'Create autofill for an Identity Verification',
    description:
      'Try to autofill an Identity Verification based on the provided phone number, date of birth and country of residence.',
  })
  .input(IdentityVerificationAutofillCreateRequestSchema)
  .output(IdentityVerificationAutofillCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
