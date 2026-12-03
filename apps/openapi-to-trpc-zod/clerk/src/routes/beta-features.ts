import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const betaFeaturesRouter = t.router({
  patchBetaFeaturesInstanceSettings: t.procedure
    .input(
      z.strictObject({
        restricted_to_allowlist: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          })
          .exactOptional(),
        from_email_address: z
          .string()
          .nullable()
          .meta({
            description:
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
          })
          .exactOptional(),
        progressive_sign_up: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        object: z
          .literal('instance_settings')
          .meta({
            description:
              "String representing the object's type. Objects of the same type share the same value.",
          })
          .exactOptional(),
        id: z.string().exactOptional(),
        restricted_to_allowlist: z.boolean().exactOptional(),
        from_email_address: z.string().exactOptional(),
        progressive_sign_up: z.boolean().exactOptional(),
        enhanced_email_deliverability: z
          .boolean()
          .meta({
            description:
              "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
            deprecated: true,
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBetaFeaturesDomain: t.procedure
    .input(
      z.strictObject({
        home_url: z
          .string()
          .meta({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          })
          .exactOptional(),
        is_secondary: z
          .boolean()
          .meta({ description: 'Whether the domain is a secondary app.' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
