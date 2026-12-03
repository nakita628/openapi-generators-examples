import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SubmissionDataRequestSchema } from '../components'

const t = initTRPC.create()

export const dataRequestsRouter = t.router({
  getDataRequestsDataRequestId: t.procedure
    .input(v.object({ data_request_id: v.string() }))
    .output(SubmissionDataRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataRequestsDataRequestId: t.procedure
    .input(
      v.object({
        data_request_id: v.string(),
        auth_phone_number_hash: v.optional(v.nullable(v.string())),
        auth_provider: v.optional(v.nullable(v.string())),
        auth_second_factor_type: v.optional(
          v.picklist([
            'none',
            'phone_number',
            'totp',
            'mobile_push',
            'security_key',
            'fingerprint',
          ]),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataRequestsDataRequestIdTokens: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
