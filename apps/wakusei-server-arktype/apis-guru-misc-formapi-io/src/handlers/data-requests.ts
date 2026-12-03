import { os } from '@orpc/server'
import { type } from 'arktype'
import { SubmissionDataRequestSchema } from '../components'

export const getDataRequestsDataRequestId = os
  .route({
    method: 'GET',
    path: '/data_requests/{data_request_id}',
    tags: ['PDF'],
    summary: 'Look up a submission data request',
    successDescription: 'completed submission data request found',
  })
  .input(type({ data_request_id: type('string') }))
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
    type({
      data_request_id: type('string'),
      'auth_phone_number_hash?': type('string | null'),
      'auth_provider?': type('string | null'),
      'auth_second_factor_type?': type(
        "'none' | 'phone_number' | 'totp' | 'mobile_push' | 'security_key' | 'fingerprint'",
      ),
      'auth_session_id_hash?': type('string | null'),
      'auth_session_started_at?': type('string | null'),
      'auth_type?': type(
        "'none' | 'password' | 'oauth' | 'email_link' | 'phone_number' | 'ldap' | 'saml'",
      ),
      'auth_user_id_hash?': type('string | null'),
      'auth_username_hash?': type('string | null'),
      'email?': type('string | null'),
      'fields?': type('string[]'),
      'metadata?': type({}),
      'name?': type('string | null'),
      'order?': type('number.integer'),
    }),
  )
  .output(
    type({
      data_request: SubmissionDataRequestSchema,
      'errors?': 'string[]',
      status: "'success' | 'error'",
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
  .input(type({ data_request_id: type('string') }))
  .output(
    type({
      'errors?': 'string[]',
      status: "'success' | 'error'",
      token: type({
        data_request_url: 'string',
        expires_at: 'string',
        id: 'string',
        secret: 'string',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
