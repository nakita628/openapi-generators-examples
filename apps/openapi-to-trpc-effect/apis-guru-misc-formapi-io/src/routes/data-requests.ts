import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubmissionDataRequestSchema } from '../components'

const t = initTRPC.create()

export const dataRequestsRouter = t.router({
  getDataRequestsDataRequestId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(SubmissionDataRequestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDataRequestsDataRequestId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_request_id: Schema.String,
          auth_phone_number_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_provider: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_second_factor_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'phone_number',
              'totp',
              'mobile_push',
              'security_key',
              'fingerprint',
            ]),
          ),
          auth_session_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_session_started_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_type: Schema.optionalKey(
            Schema.Literals([
              'none',
              'password',
              'oauth',
              'email_link',
              'phone_number',
              'ldap',
              'saml',
            ]),
          ),
          auth_user_id_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          auth_username_hash: Schema.optionalKey(Schema.NullOr(Schema.String)),
          email: Schema.optionalKey(Schema.NullOr(Schema.String)),
          fields: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.NullOr(Schema.String)),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_request: SubmissionDataRequestSchema,
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDataRequestsDataRequestIdTokens: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ data_request_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          errors: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Literals(['success', 'error']),
          token: Schema.Struct({
            data_request_url: Schema.String,
            expires_at: Schema.String,
            id: Schema.String,
            secret: Schema.String,
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
