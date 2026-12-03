import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthCallbackResponseSchema,
  AuthProvidersListResponseSchema,
  AuthResponseSchema,
  AuthStoreSessionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthCustomerEmailpassVerificationConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.String.annotate({
            description: "The verification token sent to the customer's email address.",
          }),
        }).annotate({ description: "The details required to verify the customer's email." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthCustomerProviders: t.procedure
    .output(Schema.toStandardSchemaV1(AuthProvidersListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCustomerAuthProvider: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_provider: Schema.String.annotate({ jsonSchemaExamples: ['emailpass'] }),
          body: Schema.Struct({}).annotate({
            description:
              "The input data necessary for authentication. \nFor example, for email-pass authentication, pass `email` and `password` properties. \nFor the Google and GitHub authentication providers, you can pass `callback_url` to indicate the URL in the frontend that the customer should be redirected to after completing their authentication. This will override the provider's `callbackUrl` configurations in `medusa-config.ts`.\n",
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Union([AuthResponseSchema, AuthCallbackResponseSchema])),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCustomerAuthProviderCallback: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_provider: Schema.String.annotate({ jsonSchemaExamples: ['google'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCustomerAuthProviderRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_provider: Schema.String.annotate({ jsonSchemaExamples: ['emailpass'] }),
          body: Schema.Struct({}).annotate({
            description:
              'The input data necessary for authentication. For example, for email-pass authentication, pass `email` and `password` properties.',
            jsonSchemaExamples: [{ email: 'customer@gmail.com', password: 'supersecret' }],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCustomerAuthProviderResetPassword: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_provider: Schema.String.annotate({ jsonSchemaExamples: ['emailpass'] }),
          identifier: Schema.String.annotate({
            description:
              "The customer's identifier for the selected auth provider. For example, for the `emailpass` auth provider, the value is the customer's email.",
            jsonSchemaExamples: ['customer@gmail.com'],
          }),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Optional metadata to include with the reset password token generation request.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthCustomerAuthProviderUpdate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          auth_provider: Schema.String.annotate({ jsonSchemaExamples: ['emailpass'] }),
          body: Schema.Struct({}).annotate({
            description:
              'The input data necessary for authentication with the specified auth provider. For example, for email-pass authentication, pass `email` and `password` properties.',
            jsonSchemaExamples: [{ email: 'customer@gmail.com', password: 'supersecret' }],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Whether the password was reset successfully.',
          }),
        }).annotate({ description: "Details on the reset password's status." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthMfaChallengesIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          method: Schema.String.annotate({
            description:
              'The MFA method used to verify the challenge (for example, `totp` or `recovery-code`).',
          }),
          code: Schema.String.annotate({
            description: 'The verification code generated by the chosen MFA method.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthMfaFactors: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAuthMfaFactors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.String.annotate({
            description:
              'The ID of the MFA provider to enroll the factor with (for example, `totp`).',
          }),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A human-readable label to identify the factor (for example, the name of the authenticator app or device).',
            }),
          ),
          issuer: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The issuer name shown in authenticator apps for this factor. Defaults to the application name when omitted.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Additional provider-specific data to associate with the factor.',
            }),
          ),
        }).annotate({ description: 'The details of the MFA factor to enroll.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthMfaFactorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          method: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The MFA method used to authorize disabling the factor (for example, `recovery-code`).',
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The verification code associated with the provided `method`, used to confirm the disable action.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthMfaFactorsIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          code: Schema.String.annotate({
            description:
              'The verification code generated by the MFA factor (for example, the current TOTP code from the authenticator app).',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthMfaRecoveryCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                "The number of recovery codes to generate. Must be between 1 and 50. Defaults to the provider's configured value when omitted.",
            }),
          ),
        }).annotate({ description: 'The options to use when generating recovery codes.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthSession: t.procedure
    .output(Schema.toStandardSchemaV1(AuthStoreSessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthSession: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Whether the session was deleted successfully.',
          }),
        }).annotate({ description: "The deletion's details." }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthTokenRefresh: t.procedure
    .output(Schema.toStandardSchemaV1(AuthResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerificationConfirm: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              'The token, OTP, or any other code that was sent to the customer for verification.',
          }),
          code_provider: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The provider to use for verification. This is optional. When not provided, the default `token` provider is used.',
            }),
          ),
        }).annotate({ description: 'The verification details' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerificationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entity_id: Schema.String.annotate({
            description: 'The identifier of the user or customer. For example, an email address.',
          }),
          entity_type: Schema.String.annotate({
            description:
              'The type of identity being verified. For example, "email" or "phone_number".',
          }),
          code_provider: Schema.String.annotate({
            description:
              'The provider to use to create the verification token or code. By default, Medusa provides a `token` provider that generates a random token. You can also implement your own provider to generate a code or OTP.',
          }),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Custom key-value pairs that can be passed to the verification request. This is optional and can be used to store additional information related to the verification request.',
            }),
          ),
        }).annotate({ description: 'The verification request details' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
