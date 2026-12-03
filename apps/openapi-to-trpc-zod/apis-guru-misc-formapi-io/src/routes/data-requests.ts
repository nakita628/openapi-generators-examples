import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SubmissionDataRequestSchema } from '../components'

const t = initTRPC.create()

export const dataRequestsRouter = t.router({
  getDataRequestsDataRequestId: t.procedure
    .input(z.object({ data_request_id: z.string() }))
    .output(SubmissionDataRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataRequestsDataRequestId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataRequestsDataRequestIdTokens: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
