import { os } from '@orpc/server'
import * as z from 'zod'
import { SubmissionDataRequestSchema } from '../components'

export const getDataRequestsDataRequestId = os
  .route({
    method: 'GET',
    path: '/data_requests/{data_request_id}',
    tags: ['PDF'],
    summary: 'Look up a submission data request',
    successDescription: 'completed submission data request found',
  })
  .input(z.object({ data_request_id: z.string() }))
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
    z.object({
      data_request_id: z.string(),
      auth_phone_number_hash: z.string().nullable().exactOptional(),
      auth_provider: z.string().nullable().exactOptional(),
      auth_second_factor_type: z
        .enum(['none', 'phone_number', 'totp', 'mobile_push', 'security_key', 'fingerprint'])
        .exactOptional(),
      auth_session_id_hash: z.string().nullable().exactOptional(),
      auth_session_started_at: z.string().nullable().exactOptional(),
      auth_type: z
        .enum(['none', 'password', 'oauth', 'email_link', 'phone_number', 'ldap', 'saml'])
        .exactOptional(),
      auth_user_id_hash: z.string().nullable().exactOptional(),
      auth_username_hash: z.string().nullable().exactOptional(),
      email: z.string().nullable().exactOptional(),
      fields: z.array(z.string()).exactOptional(),
      metadata: z.object({}).exactOptional(),
      name: z.string().nullable().exactOptional(),
      order: z.int().exactOptional(),
    }),
  )
  .output(
    z.object({
      data_request: SubmissionDataRequestSchema,
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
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
  .input(z.object({ data_request_id: z.string() }))
  .output(
    z.object({
      errors: z.array(z.string()).exactOptional(),
      status: z.enum(['success', 'error']),
      token: z.object({
        data_request_url: z.string(),
        expires_at: z.string(),
        id: z.string(),
        secret: z.string(),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
