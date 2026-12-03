import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CustomOAuthProviderSchemaSchema,
  IdentitySchemaSchema,
  MFAFactorSchemaSchema,
  OAuthClientSchemaSchema,
  SAMLAttributeMappingSchemaSchema,
  SSOProviderSchemaSchema,
  UserSchemaSchema,
} from '../components'

const t = initTRPC.create()

export const adminRouter = t.router({
  postAdminGenerateLink: t.procedure
    .input(
      v.object({
        type: v.picklist([
          'magiclink',
          'signup',
          'recovery',
          'email_change_current',
          'email_change_new',
        ]),
        email: v.pipe(v.string(), v.email()),
        new_email: v.optional(v.pipe(v.string(), v.email())),
        password: v.optional(v.string()),
        data: v.optional(v.object({})),
        redirect_to: v.optional(v.pipe(v.string(), v.url())),
      }),
    )
    .output(
      v.partial(
        v.looseObject({
          action_link: v.pipe(v.string(), v.url()),
          email_otp: v.string(),
          hashed_token: v.string(),
          verification_type: v.string(),
          redirect_to: v.pipe(v.string(), v.url()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminAudit: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 50),
      }),
    )
    .output(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            payload: v.partial(
              v.object({
                actor_id: v.string(),
                actor_via_sso: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
                  ),
                ),
                actor_username: v.string(),
                actor_name: v.string(),
                traits: v.object({}),
                action: v.pipe(
                  v.string(),
                  v.description(
                    'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
                  ),
                ),
                log_type: v.pipe(
                  v.string(),
                  v.description(
                    'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
                  ),
                ),
              }),
            ),
            created_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            ip_address: v.string(),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsers: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 50),
      }),
    )
    .output(
      v.partial(
        v.object({
          aud: v.pipe(v.string(), v.metadata({ deprecated: true })),
          users: v.array(UserSchemaSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(UserSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        aud: v.optional(v.pipe(v.string(), v.metadata({ deprecated: true }))),
        role: v.optional(v.string()),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
            ),
          ),
        ),
        email_confirmed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        phone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
            ),
          ),
        ),
        phone_confirmed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        confirmation_sent_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        confirmed_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        recovery_sent_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        new_email: v.optional(v.pipe(v.string(), v.email())),
        email_change_sent_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        new_phone: v.optional(v.string()),
        phone_change_sent_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        reauthentication_sent_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        last_sign_in_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        app_metadata: v.optional(v.object({})),
        user_metadata: v.optional(v.object({})),
        factors: v.optional(v.array(MFAFactorSchemaSchema)),
        identities: v.optional(v.array(IdentitySchemaSchema)),
        banned_until: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        deleted_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        is_anonymous: v.optional(v.boolean()),
      }),
    )
    .output(UserSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUserId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        should_soft_delete: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Soft delete the user instead of permanently deleting their account.'),
        ),
      }),
    )
    .output(v.pipe(v.partial(v.strictObject({})), v.metadata({ examples: [{}] })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminUsersUserIdFactors: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(MFAFactorSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminUsersUserIdFactorsFactorId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        body: v.object({}),
      }),
    )
    .output(MFAFactorSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminUsersUserIdFactorsFactorId: t.procedure
    .input(
      v.object({
        userId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        factorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(MFAFactorSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSsoProviders: t.procedure
    .output(v.partial(v.object({ items: v.array(SSOProviderSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminSsoProviders: t.procedure
    .input(
      v.object({
        type: v.literal('saml'),
        metadata_url: v.optional(v.pipe(v.string(), v.url())),
        metadata_xml: v.optional(v.string()),
        domains: v.optional(
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
              ),
            ),
          ),
        ),
        attribute_mapping: v.optional(SAMLAttributeMappingSchemaSchema),
        dedicated_scope: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
            ),
          ),
        ),
      }),
    )
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminSsoProvidersSsoProviderId: t.procedure
    .input(
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SSOProviderSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminSsoProvidersSsoProviderId: t.procedure
    .input(
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        metadata_url: v.optional(v.pipe(v.string(), v.url())),
        metadata_xml: v.optional(v.string()),
        domains: v.optional(v.array(v.pipe(v.string(), v.regex(/[a-z0-9-]+([.][a-z0-9-]+)*/)))),
        attribute_mapping: v.optional(SAMLAttributeMappingSchemaSchema),
      }),
    )
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminSsoProvidersSsoProviderId: t.procedure
    .input(
      v.object({
        ssoProviderId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(SSOProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauthClients: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 50),
      }),
    )
    .output(v.partial(v.object({ clients: v.array(OAuthClientSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOauthClients: t.procedure
    .input(
      v.object({
        client_name: v.pipe(
          v.string(),
          v.description('Human-readable name of the client application'),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.pipe(
          v.array(v.pipe(v.string(), v.url())),
          v.description('Array of redirect URIs used by the client (maximum 10)'),
        ),
        client_type: v.optional(
          v.pipe(
            v.picklist(['public', 'confidential']),
            v.description(
              "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
            ),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
            ),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description(
              'OAuth grant types the client will use (defaults to both if not specified)',
            ),
          ),
        ),
        response_types: v.optional(
          v.pipe(
            v.array(v.literal('code')),
            v.description('OAuth response types the client can use'),
          ),
        ),
        scope: v.optional(
          v.pipe(v.string(), v.description('Space-separated list of scope values')),
        ),
      }),
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminOauthClientsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
    .output(OAuthClientSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminOauthClientsClientId: t.procedure
    .input(
      v.object({
        client_id: v.string(),
        client_name: v.optional(
          v.pipe(v.string(), v.description('Human-readable name of the client application')),
        ),
        client_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's homepage"),
          ),
        ),
        logo_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description("URL of the client application's logo"),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.url())),
            v.description('Array of redirect URIs used by the client'),
          ),
        ),
        grant_types: v.optional(
          v.pipe(
            v.array(v.picklist(['authorization_code', 'refresh_token'])),
            v.description('OAuth grant types the client is authorized to use'),
          ),
        ),
        token_endpoint_auth_method: v.optional(
          v.pipe(
            v.picklist(['none', 'client_secret_basic', 'client_secret_post']),
            v.description(
              "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
            ),
          ),
        ),
      }),
    )
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminOauthClientsClientId: t.procedure
    .input(v.object({ client_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminOauthClientsClientIdRegenerateSecret: t.procedure
    .input(v.object({ client_id: v.string() }))
    .output(OAuthClientSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCustomProviders: t.procedure
    .input(v.partial(v.object({ type: v.picklist(['oauth2', 'oidc']) })))
    .output(v.partial(v.object({ providers: v.array(CustomOAuthProviderSchemaSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminCustomProviders: t.procedure
    .input(
      v.object({
        provider_type: v.pipe(
          v.picklist(['oauth2', 'oidc']),
          v.description('Type of OAuth provider'),
        ),
        identifier: v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_-]+$/)),
          v.description(
            "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
          ),
          v.metadata({ examples: ['mycompany'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('Human-readable display name'),
          v.metadata({ examples: ['My Company SSO'] }),
        ),
        client_id: v.pipe(v.string(), v.description('OAuth client ID from the provider')),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
            ),
          ),
        ),
        client_auth_method: v.pipe(
          v.optional(v.picklist(['client_secret', 'private_key_jwt']), 'client_secret'),
          v.description(
            "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
          ),
        ),
        client_assertion_audience: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
            ),
          ),
        ),
        acceptable_client_ids: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Additional acceptable client IDs for token validation'),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "OAuth scopes to request (OIDC providers will automatically include 'openid')",
            ),
            v.metadata({ examples: [['email', 'profile']] }),
          ),
        ),
        pkce_enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Enable PKCE (Proof Key for Code Exchange)'),
        ),
        attribute_mapping: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Map provider claims to user attributes (cannot map to protected system fields)',
            ),
            v.metadata({ examples: [{ email: 'user_email', name: 'full_name' }] }),
          ),
        ),
        custom_claims_allowlist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
            v.metadata({ examples: [['groups', 'org_id']] }),
          ),
        ),
        authorization_params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description(
              'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
            ),
            v.metadata({ examples: [{ prompt: 'consent' }] }),
          ),
        ),
        enabled: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the provider is enabled'),
        ),
        email_optional: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether email is optional for users from this provider'),
        ),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (required for provider_type: oidc)'),
            v.metadata({ examples: ['https://accounts.google.com'] }),
          ),
        ),
        discovery_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description(
              'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
            ),
          ),
        ),
        skip_nonce_check: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Skip nonce validation for OIDC (not recommended for production)'),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/authorize'] }),
          ),
        ),
        token_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/token'] }),
          ),
        ),
        userinfo_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)'),
            v.metadata({ examples: ['https://provider.com/oauth/userinfo'] }),
          ),
        ),
        jwks_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (optional for OAuth2)'),
          ),
        ),
      }),
    )
    .output(CustomOAuthProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminCustomProvidersIdentifier: t.procedure
    .input(v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }))
    .output(CustomOAuthProviderSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdminCustomProvidersIdentifier: t.procedure
    .input(
      v.object({
        identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)),
        name: v.optional(v.pipe(v.string(), v.description('Human-readable display name'))),
        client_id: v.optional(v.pipe(v.string(), v.description('OAuth client ID'))),
        client_secret: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
            ),
          ),
        ),
        client_auth_method: v.optional(
          v.pipe(
            v.picklist(['client_secret', 'private_key_jwt']),
            v.description(
              "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
            ),
          ),
        ),
        client_assertion_audience: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description(
              "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
            ),
          ),
        ),
        acceptable_client_ids: v.optional(
          v.pipe(v.array(v.string()), v.description('Additional acceptable client IDs')),
        ),
        scopes: v.optional(v.pipe(v.array(v.string()), v.description('OAuth scopes to request'))),
        pkce_enabled: v.optional(v.pipe(v.boolean(), v.description('Enable PKCE'))),
        attribute_mapping: v.optional(
          v.pipe(v.any(), v.description('Map provider claims to user attributes')),
        ),
        custom_claims_allowlist: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
            ),
          ),
        ),
        authorization_params: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Additional authorization request parameters as string key-value pairs'),
          ),
        ),
        enabled: v.optional(v.pipe(v.boolean(), v.description('Whether the provider is enabled'))),
        email_optional: v.optional(v.pipe(v.boolean(), v.description('Whether email is optional'))),
        issuer: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC issuer URL (for OIDC providers)'),
          ),
        ),
        discovery_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OIDC discovery URL (for OIDC providers)'),
          ),
        ),
        skip_nonce_check: v.optional(
          v.pipe(v.boolean(), v.description('Skip nonce validation for OIDC')),
        ),
        authorization_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 authorization endpoint (for OAuth2 providers)'),
          ),
        ),
        token_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 token endpoint (for OAuth2 providers)'),
          ),
        ),
        userinfo_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('OAuth 2.0 userinfo endpoint (for OAuth2 providers)'),
          ),
        ),
        jwks_uri: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('JWKS URI for token validation (for OAuth2 providers)'),
          ),
        ),
      }),
    )
    .output(CustomOAuthProviderSchemaSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminCustomProvidersIdentifier: t.procedure
    .input(v.object({ identifier: v.pipe(v.string(), v.regex(/^custom:[a-zA-Z0-9_-]+$/)) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
