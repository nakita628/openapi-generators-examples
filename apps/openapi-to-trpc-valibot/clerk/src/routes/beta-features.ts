import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const betaFeaturesRouter = t.router({
  patchBetaFeaturesInstanceSettings: t.procedure
    .input(
      v.strictObject({
        restricted_to_allowlist: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          ),
        ),
        from_email_address: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
            ),
          ),
        ),
        progressive_sign_up: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
            ),
          ),
        ),
        test_mode: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          object: v.pipe(
            v.literal('instance_settings'),
            v.description(
              "String representing the object's type. Objects of the same type share the same value.",
            ),
          ),
          id: v.string(),
          restricted_to_allowlist: v.boolean(),
          from_email_address: v.string(),
          progressive_sign_up: v.boolean(),
          enhanced_email_deliverability: v.pipe(
            v.boolean(),
            v.description(
              "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
            ),
            v.metadata({ deprecated: true }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBetaFeaturesDomain: t.procedure
    .input(
      v.partial(
        v.strictObject({
          home_url: v.pipe(
            v.string(),
            v.description(
              'The new home URL of the production instance e.g. https://www.example.com',
            ),
          ),
          is_secondary: v.pipe(
            v.boolean(),
            v.description('Whether the domain is a secondary app.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
