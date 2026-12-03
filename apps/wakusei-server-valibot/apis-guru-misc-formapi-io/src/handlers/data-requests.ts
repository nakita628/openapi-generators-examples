import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubmissionDataRequestSchema } from '../components'

export const getDataRequestsDataRequestId = os
  .route({
    method: 'GET',
    path: '/data_requests/{data_request_id}',
    tags: ['PDF'],
    summary: 'Look up a submission data request',
    successDescription: 'completed submission data request found',
  })
  .input(v.object({ data_request_id: v.string() }))
  .output(SubmissionDataRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDataRequestsDataRequestId = os
  .route({
    method: 'PUT',
    path: '/data_requests/{data_request_id}',
    tags: ['PDF'],
    summary: 'Update a submission data request',
    successDescription: 'submission data request updated',
  })
  .input(
    v.object({
      data_request_id: v.string(),
      auth_phone_number_hash: v.optional(v.nullable(v.string())),
      auth_provider: v.optional(v.nullable(v.string())),
      auth_second_factor_type: v.optional(
        v.picklist(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint']),
      ),
      auth_session_id_hash: v.optional(v.nullable(v.string())),
      auth_session_started_at: v.optional(v.nullable(v.string())),
      auth_type: v.optional(
        v.picklist(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml']),
      ),
      auth_user_id_hash: v.optional(v.nullable(v.string())),
      auth_username_hash: v.optional(v.nullable(v.string())),
      email: v.optional(v.nullable(v.string())),
      fields: v.optional(v.array(v.string())),
      metadata: v.optional(v.object({})),
      name: v.optional(v.nullable(v.string())),
      order: v.optional(v.pipe(v.number(), v.integer())),
    }),
  )
  .output(
    v.object({
      data_request: SubmissionDataRequestSchema,
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDataRequestsDataRequestIdTokens = os
  .route({
    method: 'POST',
    path: '/data_requests/{data_request_id}/tokens',
    tags: ['PDF'],
    summary: 'Creates a new data request token for form authentication',
    successStatus: 201,
    successDescription: 'token created',
  })
  .input(v.object({ data_request_id: v.string() }))
  .output(
    v.object({
      errors: v.optional(v.array(v.string())),
      status: v.picklist(['success', 'error']),
      token: v.object({
        data_request_url: v.string(),
        expires_at: v.string(),
        id: v.string(),
        secret: v.string(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
