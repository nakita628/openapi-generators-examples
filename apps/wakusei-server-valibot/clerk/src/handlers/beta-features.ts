import { os } from '@orpc/server'
import * as v from 'valibot'

export const patchBetaFeaturesInstanceSettings = os
  .route({
    method: 'PATCH',
    path: '/beta_features/instance_settings',
    tags: ['Beta Features'],
    summary: 'Update instance settings',
    description: 'Updates the settings of an instance',
    successDescription: 'InstanceSettings Server API',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putBetaFeaturesDomain = os
  .route({
    method: 'PUT',
    path: '/beta_features/domain',
    tags: ['Beta Features'],
    summary: 'Update production instance domain',
    description:
      "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
    deprecated: true,
    successStatus: 202,
    successDescription: 'Accepted',
  })
  .input(
    v.partial(
      v.strictObject({
        home_url: v.pipe(
          v.string(),
          v.description('The new home URL of the production instance e.g. https://www.example.com'),
        ),
        is_secondary: v.pipe(v.boolean(), v.description('Whether the domain is a secondary app.')),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
