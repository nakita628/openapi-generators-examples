import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  AccountResponseSchema,
  ActorCreateRequestSchema,
  ActorResponseSchema,
  ActorsResponseSchema,
  ClientPutSchema,
  ClientResponseSchema,
  ClientTokenCreateResponseSchema,
  ClientTokenCreateSchema,
  ClientTokenListResponseSchema,
  ClientTokenShowResponseSchema,
  ClientsResponseSchema,
  DefenderDeviceListResponseSchema,
  DefenderDeviceResponseSchema,
  DefenderPostureProviderListResponseSchema,
  DefenderPostureProviderResponseSchema,
  DeletedClientTokenResponseSchema,
  DeletedClientTokensResponseSchema,
  DeletedGatewayTokenResponseSchema,
  DeletedGatewayTokensResponseSchema,
  DeviceMembershipCriteriaSchema,
  EmailOTPAuthProviderListResponseSchema,
  EmailOTPAuthProviderResponseSchema,
  EntraAuthProviderListResponseSchema,
  EntraAuthProviderResponseSchema,
  EntraDirectoryListResponseSchema,
  EntraDirectoryResponseSchema,
  ExternalIdentityListResponseSchema,
  ExternalIdentityResponseSchema,
  GatewayCreateSchema,
  GatewayProvisionResponseSchema,
  GatewayResponseSchema,
  GatewayTokenResponseSchema,
  GatewayUpdateSchema,
  GatewaysResponseSchema,
  GitHubAuthProviderListResponseSchema,
  GitHubAuthProviderResponseSchema,
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
  GoogleDirectoryListResponseSchema,
  GoogleDirectoryResponseSchema,
  GroupCreateRequestSchema,
  GroupListResponseSchema,
  GroupResponseSchema,
  IntuneDeviceListResponseSchema,
  IntuneDeviceResponseSchema,
  IntunePostureProviderListResponseSchema,
  IntunePostureProviderResponseSchema,
  IruDeviceListResponseSchema,
  IruDeviceResponseSchema,
  IruPostureProviderListResponseSchema,
  IruPostureProviderResponseSchema,
  LogResponseSchema,
  LogsResponseSchema,
  MembershipListResponseSchema,
  MembershipResponseSchema,
  OIDCAuthProviderListResponseSchema,
  OIDCAuthProviderResponseSchema,
  OktaAuthProviderListResponseSchema,
  OktaAuthProviderResponseSchema,
  OktaDirectoryListResponseSchema,
  OktaDirectoryResponseSchema,
  PolicyCreateRequestSchema,
  PolicyListResponseSchema,
  PolicyResponseSchema,
  PolicyUpdateParamsSchema,
  PoolMemberListResponseSchema,
  PoolMemberResponseSchema,
  PostureFieldListResponseSchema,
  ResourceCreateRequestSchema,
  ResourceFilterSchema,
  ResourceListResponseSchema,
  ResourceResponseSchema,
  SantaDeviceListResponseSchema,
  SantaDeviceResponseSchema,
  SantaPostureProviderListResponseSchema,
  SantaPostureProviderResponseSchema,
  SentinelOneDeviceListResponseSchema,
  SentinelOneDeviceResponseSchema,
  SentinelOnePostureProviderListResponseSchema,
  SentinelOnePostureProviderResponseSchema,
  SiteCreateRequestSchema,
  SiteListResponseSchema,
  SiteResponseSchema,
  SophosDeviceListResponseSchema,
  SophosDeviceResponseSchema,
  SophosPostureProviderListResponseSchema,
  SophosPostureProviderResponseSchema,
  X509AuthProviderResponseSchema,
} from './components'

export const contract = {
  getGroups: oc
    .route({
      method: 'GET',
      path: '/groups',
      tags: ['Groups'],
      summary: 'List Groups',
      successDescription: 'Group Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        directory_id: v.optional(v.string()),
        entity_type: v.optional(v.string()),
      }),
    )
    .output(GroupListResponseSchema),
  postGroups: oc
    .route({
      method: 'POST',
      path: '/groups',
      tags: ['Groups'],
      summary: 'Create Group',
      successStatus: 201,
      successDescription: 'Group Response',
    })
    .input(GroupCreateRequestSchema)
    .output(GroupResponseSchema),
  getActorsActorIdExternalIdentities: oc
    .route({
      method: 'GET',
      path: '/actors/{actor_id}/external_identities',
      tags: ['External Identities'],
      summary: 'List External Identities for an Actor',
      successDescription: 'ExternalIdentity List Response',
    })
    .input(
      v.object({
        actor_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(ExternalIdentityListResponseSchema),
  getClientsId: oc
    .route({
      method: 'GET',
      path: '/clients/{id}',
      tags: ['Clients'],
      summary: 'Show Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ClientResponseSchema),
  putClientsId: oc
    .route({
      method: 'PUT',
      path: '/clients/{id}',
      tags: ['Clients'],
      summary: 'Update Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string(), client: ClientPutSchema }))
    .output(ClientResponseSchema),
  deleteClientsId: oc
    .route({
      method: 'DELETE',
      path: '/clients/{id}',
      tags: ['Clients'],
      summary: 'Delete a Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ClientResponseSchema),
  patchClientsId: oc
    .route({
      method: 'PATCH',
      path: '/clients/{id}',
      tags: ['Clients'],
      summary: 'Update Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string(), client: ClientPutSchema }))
    .output(ClientResponseSchema),
  getSitesSiteIdGatewaysId: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/gateways/{id}',
      tags: ['Gateways'],
      summary: 'Show Gateway',
      successDescription: 'Gateway Response',
    })
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(GatewayResponseSchema),
  putSitesSiteIdGatewaysId: oc
    .route({
      method: 'PUT',
      path: '/sites/{site_id}/gateways/{id}',
      tags: ['Gateways'],
      summary: 'Update a Gateway (rename)',
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      successDescription: 'Gateway Response',
    })
    .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema),
  deleteSitesSiteIdGatewaysId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/gateways/{id}',
      tags: ['Gateways'],
      summary: 'Delete a Gateway',
      successDescription: 'Gateway Response',
    })
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(GatewayResponseSchema),
  patchSitesSiteIdGatewaysId: oc
    .route({
      method: 'PATCH',
      path: '/sites/{site_id}/gateways/{id}',
      tags: ['Gateways'],
      summary: 'Update a Gateway (rename)',
      description:
        'Renames a Gateway. Gateways otherwise self-register their configuration (name, IP addresses) on first connect and can only be renamed, not fully edited, via this endpoint.\n',
      successDescription: 'Gateway Response',
    })
    .input(v.object({ site_id: v.string(), id: v.string(), gateway: GatewayUpdateSchema }))
    .output(GatewayResponseSchema),
  getSantaPostureProviders: oc
    .route({
      method: 'GET',
      path: '/santa_posture_providers',
      tags: ['Santa Posture Providers'],
      summary: 'List Santa posture providers',
      successDescription: 'Santa posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SantaPostureProviderListResponseSchema),
  getGithubAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/github_auth_providers/{id}',
      tags: ['GitHub Auth Providers'],
      summary: 'Show GitHub Auth Provider',
      successDescription: 'GitHub Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GitHubAuthProviderResponseSchema),
  getPostureFields: oc
    .route({
      method: 'GET',
      path: '/posture_fields',
      tags: ['Policies'],
      summary: 'List Posture Fields',
      description:
        "Lists every field a Policy's `postures` expression can test, with its type, operators, and platforms. Filter by `provider` to keep the response small.\n\nOne node of a Policy's device posture expression. A node has exactly one\nof these shapes:\n\n* `and`: a non-empty list of nodes that must all hold.\n* `or`: a non-empty list of nodes of which at least one must hold.\n* `not`: a node that must not hold.\n* a leaf: a `field`, an `op`, and for most operators a `value`.\n\nA leaf's `field` is `<provider>.<attribute>`, such as\n`intune.compliance_state` or `firezone.last_seen_version`. The provider\nis one of `firezone` (the connecting device's own record), `intune`,\n`iru`, `defender`, `santa`, `sentinelone` or `sophos`. The attribute is\none of that provider's synced device attributes. Every synced provider also has a\nboolean `enrolled` that is true when the provider knows the device.\n\nThe attribute's type decides which operators apply and what `value`\nmust be:\n\n* strings: `is`, `is_not`, `is_in`, `is_not_in`, `contains`,\n  `does_not_contain`, `starts_with`, `ends_with`, `matches`,\n  `does_not_match`. Comparisons ignore case. `is_in` and `is_not_in`\n  take a list of strings. `matches` and `does_not_match` take a regular\n  expression.\n* booleans: `is` with `true` or `false`.\n* numbers: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`.\n* versions: `is`, `is_not`, `gt`, `gte`, `lt`, `lte`, compared segment\n  by segment, so `14.4` equals `14.4.0`.\n* timestamps: `before` and `after` with an ISO 8601 datetime such as\n  `2026-01-01T00:00:00Z`; `within_last` and `not_within_last` with an\n  ISO 8601 duration such as `PT24H` or `P30D`. A date-only attribute\n  counts as the start of that day in UTC.\n* IP addresses: `is_in_cidr` and `is_not_in_cidr` with a list of CIDRs.\n  `firezone.ipv4` takes IPv4 CIDRs only and `firezone.ipv6` IPv6 only.\n* lists of strings: `contains`, `does_not_contain`, `contains_any_of`,\n  `contains_all_of`, `is_empty`, `is_not_empty`.\n* JSON attributes: `is_empty`, `is_not_empty`.\n\nThe value `@latest` on `firezone.last_seen_version` stands for the newest\nClient release for the device's platform.\n\n`enum_string` uses the string operators; `integer` and `float` use the\nnumeric operators. `string_array` values use a single string for `contains`\nand `does_not_contain`, or a non-empty string list for `contains_any_of`\nand `contains_all_of`.\n\nEvery attribute also accepts `exists` and `does_not_exist`. These and\n`is_empty` / `is_not_empty` take no value: omit `value` or set it to null.\nMissing attributes fail every operator except `does_not_exist`, including\nnegative operators such as `is_not`. A missing provider is evaluated as\none empty row. Its synthetic `enrolled` field is false, so `enrolled is\nfalse` can explicitly match an unenrolled device. `not` negates the\nresult and can also match missing data; use a positive `enrolled is true`\ncheck when enrollment is required.\n\nThe device's platform comes from its matched provider records, such as\nthe operating system an MDM or EDR reports. Leaves that do not apply to\nthat platform are removed before evaluation, including inside `or` and\n`not`. An expression with no applicable leaves passes. A provider with a\nmatched record keeps its leaves, except leaves on fields narrower than\nthe provider. If no record names a platform, no leaves are removed. Each\nfield lists the platforms it applies to.\nProvider `os_up_to_date` fields are computed from known OS releases;\nthey are not raw provider attributes.\n\nWhen a device matches more than one record of a provider, a leaf holds\nwhen any record satisfies it. Set `rows` to `all` to require every\nrecord. Different leaves may match different provider rows; `and` does\nnot require one row to satisfy all leaves. `rows` is not allowed for\n`firezone`, which always describes exactly one connecting device.\n\nExpressions allow at most 10 nested boolean levels and 100 leaves.\nList values contain 1–100 items; strings are at most 1024 bytes and\nregular expressions at most 256 bytes. Unknown fields, incompatible\noperators, invalid values, and exceeded limits return HTTP 422 with\na path in `validation_errors.postures`.\n",
      successDescription: 'Posture Field Response',
    })
    .input(
      v.object({
        provider: v.optional(
          v.picklist(['firezone', 'intune', 'iru', 'defender', 'santa', 'sentinelone', 'sophos']),
        ),
      }),
    )
    .output(PostureFieldListResponseSchema),
  getOidcAuthProviders: oc
    .route({
      method: 'GET',
      path: '/oidc_auth_providers',
      tags: ['OIDC Auth Providers'],
      summary: 'List OIDC Auth Providers',
      successDescription: 'OIDC Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(OIDCAuthProviderListResponseSchema),
  deleteSitesSiteIdGatewayTokensId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/gateway_tokens/{id}',
      tags: ['Gateway Tokens'],
      summary: 'Delete a Gateway Token',
      successDescription: 'Deleted Token Response',
    })
    .input(v.object({ site_id: v.string(), id: v.string() }))
    .output(DeletedGatewayTokenResponseSchema),
  getSentinelonePostureProviders: oc
    .route({
      method: 'GET',
      path: '/sentinelone_posture_providers',
      tags: ['SentinelOne Posture Providers'],
      summary: 'List SentinelOne posture providers',
      successDescription: 'SentinelOne posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SentinelOnePostureProviderListResponseSchema),
  getActorsId: oc
    .route({
      method: 'GET',
      path: '/actors/{id}',
      tags: ['Actors'],
      summary: 'Show Actor',
      successDescription: 'ActorResponse',
    })
    .input(v.object({ id: v.string() }))
    .output(ActorResponseSchema),
  putActorsId: oc
    .route({
      method: 'PUT',
      path: '/actors/{id}',
      tags: ['Actors'],
      summary: 'Update an Actor',
      description:
        "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
      successDescription: 'ActorResponse',
    })
    .input(
      v.object({
        id: v.string(),
        actor: v.object({
          allow_email_otp_sign_in: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow Email OTP Sign In'),
            v.metadata({ examples: [false] }),
          ),
          email: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Actor Email. Optional for service accounts.'),
              v.metadata({ examples: ['joe.user@example.com'] }),
            ),
          ),
          is_disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['account_user', 'service_account']),
              v.description('Actor Type. Users can only be promoted to admin in the portal.'),
              v.metadata({ examples: ['account_user'] }),
            ),
          ),
        }),
      }),
    )
    .output(ActorResponseSchema),
  deleteActorsId: oc
    .route({
      method: 'DELETE',
      path: '/actors/{id}',
      tags: ['Actors'],
      summary: 'Delete an Actor',
      description: 'Deletes an Actor. Admins and API clients can only be deleted in the portal.',
      successDescription: 'ActorResponse',
    })
    .input(v.object({ id: v.string() }))
    .output(ActorResponseSchema),
  patchActorsId: oc
    .route({
      method: 'PATCH',
      path: '/actors/{id}',
      tags: ['Actors'],
      summary: 'Update an Actor',
      description:
        "Updates an Actor.\n\n**Warning: changing an Actor's email signs them out and unlinks their identity providers.**\n\nIf the `email` field is changed to a different address, Firezone will:\n\n- Unlink every identity provider (Google, Okta, Entra, etc.) connected to this Actor.\n- End all active sessions for this Actor, both in the admin portal and on\n  connected Client devices, no matter how the Actor signed in (identity\n  provider, email OTP, or username and password). The user will be signed\n  out immediately.\n\nThe Actor will need to sign in again through their identity provider, which\nre-links it under the new email.\n\nEmail comparison ignores case and surrounding whitespace, so changes like\n`User@Example.com` → `user@example.com` are not treated as a real change\nand will not unlink identities.\n\n**Setting `is_disabled` to `true` immediately revokes all of the Actor's\nauthorizations, disconnects its Clients, and prevents it from\nauthenticating.** An Actor cannot disable itself.\n\nAdmins and API clients can only be changed in the portal, and users can only\nbe promoted to admin there.\n",
      successDescription: 'ActorResponse',
    })
    .input(
      v.object({
        id: v.string(),
        actor: v.object({
          allow_email_otp_sign_in: v.pipe(
            v.optional(v.boolean(), false),
            v.description('Allow Email OTP Sign In'),
            v.metadata({ examples: [false] }),
          ),
          email: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('Actor Email. Optional for service accounts.'),
              v.metadata({ examples: ['joe.user@example.com'] }),
            ),
          ),
          is_disabled: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Whether the Actor is disabled. Setting this to `true` immediately revokes the Actor's active Client tokens and portal sessions. An Actor cannot disable itself.",
            ),
            v.metadata({ examples: [false] }),
          ),
          name: v.optional(
            v.pipe(v.string(), v.description('Actor Name'), v.metadata({ examples: ['Joe User'] })),
          ),
          type: v.optional(
            v.pipe(
              v.picklist(['account_user', 'service_account']),
              v.description('Actor Type. Users can only be promoted to admin in the portal.'),
              v.metadata({ examples: ['account_user'] }),
            ),
          ),
        }),
      }),
    )
    .output(ActorResponseSchema),
  putClientsIdVerify: oc
    .route({
      method: 'PUT',
      path: '/clients/{id}/verify',
      tags: ['Clients'],
      summary: 'Verify Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ClientResponseSchema),
  getActorsActorIdClientTokens: oc
    .route({
      method: 'GET',
      path: '/actors/{actor_id}/client_tokens',
      tags: ['Client Tokens'],
      summary: 'List Client Tokens for service_account, account_user, or account_admin_user actors',
      successDescription: 'Client Token List Response',
    })
    .input(
      v.object({
        actor_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(ClientTokenListResponseSchema),
  postActorsActorIdClientTokens: oc
    .route({
      method: 'POST',
      path: '/actors/{actor_id}/client_tokens',
      tags: ['Client Tokens'],
      summary: 'Create a Client Token for a Service Account',
      successStatus: 201,
      successDescription: 'Client Token Response',
    })
    .input(v.object({ actor_id: v.string(), client_token: ClientTokenCreateSchema }))
    .output(ClientTokenCreateResponseSchema),
  deleteActorsActorIdClientTokens: oc
    .route({
      method: 'DELETE',
      path: '/actors/{actor_id}/client_tokens',
      tags: ['Client Tokens'],
      summary:
        'Delete all Client Tokens for service_account, account_user, or account_admin_user actors',
      successDescription: 'Deleted Client Tokens Response',
    })
    .input(v.object({ actor_id: v.string() }))
    .output(DeletedClientTokensResponseSchema),
  getActorsActorIdClientTokensId: oc
    .route({
      method: 'GET',
      path: '/actors/{actor_id}/client_tokens/{id}',
      tags: ['Client Tokens'],
      summary:
        'Show a Client Token for service_account, account_user, or account_admin_user actors',
      successDescription: 'Client Token Response',
    })
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ClientTokenShowResponseSchema),
  deleteActorsActorIdClientTokensId: oc
    .route({
      method: 'DELETE',
      path: '/actors/{actor_id}/client_tokens/{id}',
      tags: ['Client Tokens'],
      summary: 'Delete a Client Token',
      successDescription: 'Deleted Client Token Response',
    })
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(DeletedClientTokenResponseSchema),
  getEmailOtpAuthProviders: oc
    .route({
      method: 'GET',
      path: '/email_otp_auth_providers',
      tags: ['Email OTP Auth Providers'],
      summary: 'List Email OTP Auth Providers',
      successDescription: 'Email OTP Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(EmailOTPAuthProviderListResponseSchema),
  getEntraAuthProviders: oc
    .route({
      method: 'GET',
      path: '/entra_auth_providers',
      tags: ['Entra Auth Providers'],
      summary: 'List Entra Auth Providers',
      successDescription: 'Entra Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(EntraAuthProviderListResponseSchema),
  getIruPostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/iru_posture_providers/{id}',
      tags: ['Iru Posture Providers'],
      summary: 'Show an Iru posture provider',
      successDescription: 'Iru posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(IruPostureProviderResponseSchema),
  putIruPostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/iru_posture_providers/{id}',
      tags: ['Iru Posture Providers'],
      summary: 'Update an Iru posture provider',
      description:
        'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Iru posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        iru_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Iru'] }),
            ),
          }),
        ),
      }),
    )
    .output(IruPostureProviderResponseSchema),
  deleteIruPostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/iru_posture_providers/{id}',
      tags: ['Iru Posture Providers'],
      summary: 'Delete an Iru posture provider',
      description:
        'Deletes an Iru posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Iru\nprovider is left, `iru.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'Iru posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(IruPostureProviderResponseSchema),
  patchIruPostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/iru_posture_providers/{id}',
      tags: ['Iru Posture Providers'],
      summary: 'Update an Iru posture provider',
      description:
        'Renames, enables, or disables an Iru posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Iru provider is left, `iru.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Iru posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        iru_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Iru'] }),
            ),
          }),
        ),
      }),
    )
    .output(IruPostureProviderResponseSchema),
  getSites: oc
    .route({
      method: 'GET',
      path: '/sites',
      tags: ['Sites'],
      summary: 'List Sites',
      successDescription: 'Site Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(SiteListResponseSchema),
  postSites: oc
    .route({
      method: 'POST',
      path: '/sites',
      tags: ['Sites'],
      summary: 'Create Site',
      successStatus: 201,
      successDescription: 'Site Response',
    })
    .input(SiteCreateRequestSchema)
    .output(SiteResponseSchema),
  getSitesId: oc
    .route({
      method: 'GET',
      path: '/sites/{id}',
      tags: ['Sites'],
      summary: 'Show Site',
      successDescription: 'Site Response',
    })
    .input(v.object({ id: v.string() }))
    .output(SiteResponseSchema),
  putSitesId: oc
    .route({
      method: 'PUT',
      path: '/sites/{id}',
      tags: ['Sites'],
      summary: 'Update a Site',
      successDescription: 'Site Response',
    })
    .input(
      v.object({
        id: v.string(),
        site: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Site Name'),
              v.metadata({ examples: ['vpc-us-east'] }),
            ),
          }),
        ),
      }),
    )
    .output(SiteResponseSchema),
  deleteSitesId: oc
    .route({
      method: 'DELETE',
      path: '/sites/{id}',
      tags: ['Sites'],
      summary: 'Delete a Site',
      description:
        "Deletes a Site. Deleting is not blocked when the Site still has Gateways or Resources.\n\nThe Site's Gateways, Gateway tokens, and Resources are deleted with it. Every Policy for those Resources is deleted too, and Clients lose access to them right away. The system-managed Internet Site cannot be deleted.\n",
      successDescription: 'Site Response',
    })
    .input(v.object({ id: v.string() }))
    .output(SiteResponseSchema),
  patchSitesId: oc
    .route({
      method: 'PATCH',
      path: '/sites/{id}',
      tags: ['Sites'],
      summary: 'Update a Site',
      successDescription: 'Site Response',
    })
    .input(
      v.object({
        id: v.string(),
        site: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Site Name'),
              v.metadata({ examples: ['vpc-us-east'] }),
            ),
          }),
        ),
      }),
    )
    .output(SiteResponseSchema),
  getGoogleAuthProviders: oc
    .route({
      method: 'GET',
      path: '/google_auth_providers',
      tags: ['Google Auth Providers'],
      summary: 'List Google Auth Providers',
      successDescription: 'Google Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GoogleAuthProviderListResponseSchema),
  getPoliciesId: oc
    .route({
      method: 'GET',
      path: '/policies/{id}',
      tags: ['Policies'],
      summary: 'Show Policy',
      successDescription: 'Policy Response',
    })
    .input(v.object({ id: v.string() }))
    .output(PolicyResponseSchema),
  putPoliciesId: oc
    .route({
      method: 'PUT',
      path: '/policies/{id}',
      tags: ['Policies'],
      summary: 'Update a Policy',
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      successDescription: 'Policy Response',
    })
    .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema),
  deletePoliciesId: oc
    .route({
      method: 'DELETE',
      path: '/policies/{id}',
      tags: ['Policies'],
      summary: 'Delete a Policy',
      successDescription: 'Policy Response',
    })
    .input(v.object({ id: v.string() }))
    .output(PolicyResponseSchema),
  patchPoliciesId: oc
    .route({
      method: 'PATCH',
      path: '/policies/{id}',
      tags: ['Policies'],
      summary: 'Update a Policy',
      description:
        'Updates a Policy.\n\nA Policy is enabled or disabled through the `is_disabled` field. Disabling a Policy stops it granting access without deleting it.\n\nSet `policy.postures` to replace the entire device posture expression.\nOmit it to preserve existing postures. Send `{"policy":{"postures":null}}`\nto remove the posture requirement; clearing is allowed even after an\naccount downgrade. Other policy attributes, including `conditions`, are\nunchanged when omitted. Conditions and postures must both hold.\n\nNon-empty `conditions` require the `policy_conditions` entitlement or\nreturn 403. Sending an empty list to remove them is allowed even after\nan account downgrade.\n\nNon-null postures require the `device_posture` entitlement (Enterprise)\nor return 403. Invalid expressions return 422 with a path in\n`validation_errors.postures`. See `PolicyPostureNode` for the expression\ngrammar, complete field catalog, operator types, platform behavior, and\nlimits. `GET /posture_fields` lists the same fields as structured data.\nChanging postures revokes this policy\'s active authorizations,\ninterrupting affected connections until they are reauthorized.\n',
      successDescription: 'Policy Response',
    })
    .input(v.object({ id: v.string(), policy: PolicyUpdateParamsSchema }))
    .output(PolicyResponseSchema),
  getIntunePostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/intune_posture_providers/{id}',
      tags: ['Intune Posture Providers'],
      summary: 'Show an Intune posture provider',
      successDescription: 'Intune posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(IntunePostureProviderResponseSchema),
  putIntunePostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/intune_posture_providers/{id}',
      tags: ['Intune Posture Providers'],
      summary: 'Update an Intune posture provider',
      description:
        'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Intune posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        intune_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Microsoft Intune'] }),
            ),
          }),
        ),
      }),
    )
    .output(IntunePostureProviderResponseSchema),
  deleteIntunePostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/intune_posture_providers/{id}',
      tags: ['Intune Posture Providers'],
      summary: 'Delete an Intune posture provider',
      description:
        'Deletes an Intune posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Intune\nprovider is left, `intune.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'Intune posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(IntunePostureProviderResponseSchema),
  patchIntunePostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/intune_posture_providers/{id}',
      tags: ['Intune Posture Providers'],
      summary: 'Update an Intune posture provider',
      description:
        'Renames, enables, or disables an Intune posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Intune provider is left, `intune.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Intune posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        intune_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Microsoft Intune'] }),
            ),
          }),
        ),
      }),
    )
    .output(IntunePostureProviderResponseSchema),
  getX509AuthProvider: oc
    .route({
      method: 'GET',
      path: '/x509_auth_provider',
      tags: ['X.509 Auth Providers'],
      summary: 'Show X.509 Auth Provider',
      successDescription: 'X.509 Auth Provider Response',
    })
    .output(X509AuthProviderResponseSchema),
  getResources: oc
    .route({
      method: 'GET',
      path: '/resources',
      tags: ['Resources'],
      summary: 'List Resources',
      successDescription: 'Resource Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        type: v.optional(v.string()),
        site_id: v.optional(v.string()),
        address: v.optional(v.string()),
        ip_stack: v.optional(v.string()),
      }),
    )
    .output(ResourceListResponseSchema),
  postResources: oc
    .route({
      method: 'POST',
      path: '/resources',
      tags: ['Resources'],
      summary: 'Create Resource',
      successStatus: 201,
      successDescription: 'Resource Response',
    })
    .input(ResourceCreateRequestSchema)
    .output(ResourceResponseSchema),
  getActorsActorIdExternalIdentitiesId: oc
    .route({
      method: 'GET',
      path: '/actors/{actor_id}/external_identities/{id}',
      tags: ['External Identities'],
      summary: 'Show External Identity',
      successDescription: 'ExternalIdentity Response',
    })
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ExternalIdentityResponseSchema),
  deleteActorsActorIdExternalIdentitiesId: oc
    .route({
      method: 'DELETE',
      path: '/actors/{actor_id}/external_identities/{id}',
      tags: ['External Identities'],
      summary: 'Delete an External Identity',
      description:
        'Deletes an External Identity. Identities of admins can only be deleted in the portal.',
      successDescription: 'ExternalIdentity Response',
    })
    .input(v.object({ actor_id: v.string(), id: v.string() }))
    .output(ExternalIdentityResponseSchema),
  getSentineloneDevices: oc
    .route({
      method: 'GET',
      path: '/sentinelone_devices',
      tags: ['SentinelOne Devices'],
      summary: 'List synced SentinelOne devices',
      successDescription: 'SentinelOne device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SentinelOneDeviceListResponseSchema),
  getOktaAuthProviders: oc
    .route({
      method: 'GET',
      path: '/okta_auth_providers',
      tags: ['Okta Auth Providers'],
      summary: 'List Okta Auth Providers',
      successDescription: 'Okta Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(OktaAuthProviderListResponseSchema),
  getIntuneDevicesId: oc
    .route({
      method: 'GET',
      path: '/intune_devices/{id}',
      tags: ['Intune Devices'],
      summary: 'Show a synced Intune device',
      successDescription: 'Intune device response',
    })
    .input(v.object({ id: v.string() }))
    .output(IntuneDeviceResponseSchema),
  getSophosPostureProviders: oc
    .route({
      method: 'GET',
      path: '/sophos_posture_providers',
      tags: ['Sophos Posture Providers'],
      summary: 'List Sophos posture providers',
      successDescription: 'Sophos posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SophosPostureProviderListResponseSchema),
  getDefenderPostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/defender_posture_providers/{id}',
      tags: ['Defender Posture Providers'],
      summary: 'Show a Defender posture provider',
      successDescription: 'Defender posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(DefenderPostureProviderResponseSchema),
  putDefenderPostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/defender_posture_providers/{id}',
      tags: ['Defender Posture Providers'],
      summary: 'Update a Defender posture provider',
      description:
        'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Defender posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        defender_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Microsoft Defender for Endpoint'] }),
            ),
          }),
        ),
      }),
    )
    .output(DefenderPostureProviderResponseSchema),
  deleteDefenderPostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/defender_posture_providers/{id}',
      tags: ['Defender Posture Providers'],
      summary: 'Delete a Defender posture provider',
      description:
        'Deletes a Defender posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Defender\nprovider is left, `defender.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'Defender posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(DefenderPostureProviderResponseSchema),
  patchDefenderPostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/defender_posture_providers/{id}',
      tags: ['Defender Posture Providers'],
      summary: 'Update a Defender posture provider',
      description:
        'Renames, enables, or disables a Defender posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Defender provider is left, `defender.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Defender posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        defender_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Microsoft Defender for Endpoint'] }),
            ),
          }),
        ),
      }),
    )
    .output(DefenderPostureProviderResponseSchema),
  getIntunePostureProviders: oc
    .route({
      method: 'GET',
      path: '/intune_posture_providers',
      tags: ['Intune Posture Providers'],
      summary: 'List Intune posture providers',
      successDescription: 'Intune posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(IntunePostureProviderListResponseSchema),
  getGroupsGroupIdMemberships: oc
    .route({
      method: 'GET',
      path: '/groups/{group_id}/memberships',
      tags: ['Memberships'],
      summary: 'List Memberships',
      description:
        'Lists the Actors in a Group.\n\nThe built-in Everyone Group has no explicit memberships. For it, this lists every user and admin Actor in the account, which is who the Group grants access to. Service accounts and API clients are never members of the Everyone Group.\n',
      successDescription: 'Membership Response',
    })
    .input(
      v.object({
        group_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(MembershipListResponseSchema),
  putGroupsGroupIdMemberships: oc
    .route({
      method: 'PUT',
      path: '/groups/{group_id}/memberships',
      tags: ['Memberships'],
      summary: 'Update Memberships',
      description:
        "Replaces the Group's entire membership list with the given Actors.\n\nAny Actor not named in the request is removed from the Group. To add or\nremove individual Actors without disturbing the rest, use `PATCH`.\n\nMembers that are not changing keep their membership rows, so a replace that\nleaves the list untouched is a no-op rather than a full rewrite.\n\nRepeating an Actor in the request body is not an error; the list is\ndeduplicated. `actor_ids` in the response is sorted, not returned in\nrequest order.\n",
      successDescription: 'Membership Response',
    })
    .input(
      v.object({
        group_id: v.string(),
        memberships: v.pipe(
          v.array(
            v.partial(
              v.object({
                actor_id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Actor ID'),
                ),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { actor_id: '4ddfa557-7dfc-484f-894c-2024ec3fe9f7' },
                { actor_id: '89d22f71-939d-442d-b148-897b730adfb4' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(MembershipResponseSchema),
  patchGroupsGroupIdMemberships: oc
    .route({
      method: 'PATCH',
      path: '/groups/{group_id}/memberships',
      tags: ['Memberships'],
      summary: 'Update an Membership',
      description:
        "Adds and/or removes individual Actors, leaving every other member of the\nGroup untouched.\n\nBoth operations are idempotent: adding an Actor already in the Group and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso an Actor named in both ends up in the Group. Retrying a request that may\nalready have been applied is therefore safe.\n\nRepeating an Actor within `add` or `remove` is not an error; both lists are\ndeduplicated. `actor_ids` in the response is sorted.\n",
      successDescription: 'Membership Response',
    })
    .input(
      v.object({
        group_id: v.string(),
        memberships: v.partial(
          v.object({
            add: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Actor ID'),
                ),
              ),
              v.description('Array of Actor IDs'),
              v.metadata({ examples: [['4ddfa557-7dfc-484f-894c-2024ec3fe9f7']] }),
            ),
            remove: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Actor ID'),
                ),
              ),
              v.description('Array of Actor IDs'),
              v.metadata({ examples: [['89d22f71-939d-442d-b148-897b730adfb4']] }),
            ),
          }),
        ),
      }),
    )
    .output(MembershipResponseSchema),
  getGoogleDirectories: oc
    .route({
      method: 'GET',
      path: '/google_directories',
      tags: ['Google Directories'],
      summary: 'List Google Directories',
      successDescription: 'Google Directory Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GoogleDirectoryListResponseSchema),
  getSentineloneDevicesSentineloneAgent: oc
    .route({
      method: 'GET',
      path: '/sentinelone_devices/{sentinelone_agent}',
      tags: ['SentinelOne Devices'],
      summary: 'Show a synced SentinelOne device',
      successDescription: 'SentinelOne device response',
    })
    .input(v.object({ sentinelone_agent: v.string() }))
    .output(SentinelOneDeviceResponseSchema),
  getSantaPostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/santa_posture_providers/{id}',
      tags: ['Santa Posture Providers'],
      summary: 'Show a Santa posture provider',
      successDescription: 'Santa posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SantaPostureProviderResponseSchema),
  putSantaPostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/santa_posture_providers/{id}',
      tags: ['Santa Posture Providers'],
      summary: 'Update a Santa posture provider',
      description:
        'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Santa posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        santa_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Santa'] }),
            ),
          }),
        ),
      }),
    )
    .output(SantaPostureProviderResponseSchema),
  deleteSantaPostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/santa_posture_providers/{id}',
      tags: ['Santa Posture Providers'],
      summary: 'Delete a Santa posture provider',
      description:
        'Deletes a Santa posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Santa\nprovider is left, `santa.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'Santa posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SantaPostureProviderResponseSchema),
  patchSantaPostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/santa_posture_providers/{id}',
      tags: ['Santa Posture Providers'],
      summary: 'Update a Santa posture provider',
      description:
        'Renames, enables, or disables a Santa posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Santa provider is left, `santa.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Santa posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        santa_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Santa'] }),
            ),
          }),
        ),
      }),
    )
    .output(SantaPostureProviderResponseSchema),
  getGoogleDirectoriesId: oc
    .route({
      method: 'GET',
      path: '/google_directories/{id}',
      tags: ['Google Directories'],
      summary: 'Show Google Directory',
      successDescription: 'Google Directory Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GoogleDirectoryResponseSchema),
  getSantaDevices: oc
    .route({
      method: 'GET',
      path: '/santa_devices',
      tags: ['Santa Devices'],
      summary: 'List synced Santa devices',
      successDescription: 'Santa device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SantaDeviceListResponseSchema),
  putClientsIdUnverify: oc
    .route({
      method: 'PUT',
      path: '/clients/{id}/unverify',
      tags: ['Clients'],
      summary: 'Unverify Client',
      successDescription: 'Client Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ClientResponseSchema),
  getResourcesId: oc
    .route({
      method: 'GET',
      path: '/resources/{id}',
      tags: ['Resources'],
      summary: 'Show Resource',
      successDescription: 'Resource Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ResourceResponseSchema),
  putResourcesId: oc
    .route({
      method: 'PUT',
      path: '/resources/{id}',
      tags: ['Resources'],
      summary: 'Update Resource',
      successDescription: 'Resource Response',
    })
    .input(
      v.object({
        id: v.string(),
        resource: v.partial(
          v.object({
            address: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
              ),
              v.metadata({ examples: ['10.0.0.10'] }),
            ),
            address_description: v.pipe(
              v.nullable(v.string()),
              v.description('Resource address description'),
              v.metadata({ examples: ['Production Database'] }),
            ),
            device_membership_criteria: DeviceMembershipCriteriaSchema,
            filters: v.pipe(
              v.array(ResourceFilterSchema),
              v.description(
                'Traffic filters restricting the protocols and ports the Resource exposes',
              ),
              v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
            ),
            ip_stack: v.pipe(
              v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
              v.description('IP stack type. Only supported for DNS resources.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Resource name'),
              v.metadata({ examples: ['Prod DB'] }),
            ),
            site_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description(
                'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
              ),
              v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
            ),
            type: v.pipe(
              v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
              v.description(
                'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
              ),
              v.metadata({ examples: ['ip'] }),
            ),
          }),
        ),
      }),
    )
    .output(ResourceResponseSchema),
  deleteResourcesId: oc
    .route({
      method: 'DELETE',
      path: '/resources/{id}',
      tags: ['Resources'],
      summary: 'Delete Resource',
      description:
        'Deletes a Resource. Deleting is not blocked when Policies still use the Resource.\n\nEvery Policy for the Resource is deleted with it, and Clients lose access to the Resource right away. Use `GET /policies?resource_id=...` first to see which Policies will be deleted. The Internet Resource cannot be deleted.\n',
      successDescription: 'Resource Response',
    })
    .input(v.object({ id: v.string() }))
    .output(ResourceResponseSchema),
  patchResourcesId: oc
    .route({
      method: 'PATCH',
      path: '/resources/{id}',
      tags: ['Resources'],
      summary: 'Update Resource',
      successDescription: 'Resource Response',
    })
    .input(
      v.object({
        id: v.string(),
        resource: v.partial(
          v.object({
            address: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
              ),
              v.metadata({ examples: ['10.0.0.10'] }),
            ),
            address_description: v.pipe(
              v.nullable(v.string()),
              v.description('Resource address description'),
              v.metadata({ examples: ['Production Database'] }),
            ),
            device_membership_criteria: DeviceMembershipCriteriaSchema,
            filters: v.pipe(
              v.array(ResourceFilterSchema),
              v.description(
                'Traffic filters restricting the protocols and ports the Resource exposes',
              ),
              v.metadata({ examples: [[{ ports: ['5432'], protocol: 'tcp' }]] }),
            ),
            ip_stack: v.pipe(
              v.nullable(v.picklist(['ipv4_only', 'ipv6_only', 'dual'])),
              v.description('IP stack type. Only supported for DNS resources.'),
            ),
            name: v.pipe(
              v.string(),
              v.description('Resource name'),
              v.metadata({ examples: ['Prod DB'] }),
            ),
            site_id: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
              ),
              v.description(
                'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
              ),
              v.metadata({ examples: ['0642e09d-b3a2-47e4-9cd1-c2195faeeb67'] }),
            ),
            type: v.pipe(
              v.picklist(['cidr', 'ip', 'dns', 'internet', 'device_pool']),
              v.description(
                'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
              ),
              v.metadata({ examples: ['ip'] }),
            ),
          }),
        ),
      }),
    )
    .output(ResourceResponseSchema),
  getEntraDirectories: oc
    .route({
      method: 'GET',
      path: '/entra_directories',
      tags: ['Entra Directories'],
      summary: 'List Entra Directories',
      successDescription: 'Entra Directory Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(EntraDirectoryListResponseSchema),
  getEntraAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/entra_auth_providers/{id}',
      tags: ['Entra Auth Providers'],
      summary: 'Show Entra Auth Provider',
      successDescription: 'Entra Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(EntraAuthProviderResponseSchema),
  getClients: oc
    .route({
      method: 'GET',
      path: '/clients',
      tags: ['Clients'],
      summary: 'List Clients',
      successDescription: 'Client Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        firezone_id: v.optional(v.string()),
        actor_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        online: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        last_seen_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        last_seen_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        client_type: v.optional(v.picklist(['headless', 'gui', 'apple', 'android'])),
      }),
    )
    .output(ClientsResponseSchema),
  getAccount: oc
    .route({
      method: 'GET',
      path: '/account',
      tags: ['Account'],
      summary: 'Show Account',
      successDescription: 'AccountResponse',
    })
    .output(AccountResponseSchema),
  getSophosDevicesId: oc
    .route({
      method: 'GET',
      path: '/sophos_devices/{id}',
      tags: ['Sophos Devices'],
      summary: 'Show a synced Sophos device',
      successDescription: 'Sophos device response',
    })
    .input(v.object({ id: v.string() }))
    .output(SophosDeviceResponseSchema),
  postSitesSiteIdGatewayTokens: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/gateway_tokens',
      tags: ['Gateway Tokens'],
      summary: 'Create a Gateway Token',
      description:
        "Deprecated: creates a multi-owner Site token shared by all of a Site's gateways. Prefer creating a single-owner token for a specific gateway via `POST /sites/{site_id}/gateways/{gateway_id}/token`.",
      deprecated: true,
      successStatus: 201,
      successDescription: 'New Token Response',
    })
    .input(v.object({ site_id: v.string() }))
    .output(GatewayTokenResponseSchema),
  deleteSitesSiteIdGatewayTokens: oc
    .route({
      method: 'DELETE',
      path: '/sites/{site_id}/gateway_tokens',
      tags: ['Gateway Tokens'],
      summary: 'Delete all Gateway Tokens for a Site',
      successDescription: 'Deleted Tokens Response',
    })
    .input(v.object({ site_id: v.string() }))
    .output(DeletedGatewayTokensResponseSchema),
  getIruDevicesId: oc
    .route({
      method: 'GET',
      path: '/iru_devices/{id}',
      tags: ['Iru Devices'],
      summary: 'Show a synced Iru device',
      successDescription: 'Iru device response',
    })
    .input(v.object({ id: v.string() }))
    .output(IruDeviceResponseSchema),
  getIntuneDevices: oc
    .route({
      method: 'GET',
      path: '/intune_devices',
      tags: ['Intune Devices'],
      summary: 'List synced Intune devices',
      successDescription: 'Intune device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(IntuneDeviceListResponseSchema),
  getResourcesResourceIdPoolMembers: oc
    .route({
      method: 'GET',
      path: '/resources/{resource_id}/pool_members',
      tags: ['Pool Members'],
      summary: 'List Pool Members',
      description:
        'Deprecated. Read `device_membership_criteria` on the Resource instead, which\nalso describes the pools that pick their members by a rule.\n\nLists the Clients a `device_pool` Resource names as its members.\n\nReturns 400 for any other Resource type, and for a device pool whose members are\npicked by a rule rather than named.\n',
      deprecated: true,
      successDescription: 'Pool Member Response',
    })
    .input(
      v.object({
        resource_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(PoolMemberListResponseSchema),
  putResourcesResourceIdPoolMembers: oc
    .route({
      method: 'PUT',
      path: '/resources/{resource_id}/pool_members',
      tags: ['Pool Members'],
      summary: 'Replace Pool Members',
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nReplaces the Resource's entire membership list with the given Clients.\n\nAny Client not named in the request is removed from the pool. To add or\nremove individual Clients without disturbing the rest, use `PATCH`.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      deprecated: true,
      successDescription: 'Pool Member Response',
    })
    .input(
      v.object({
        resource_id: v.string(),
        pool_members: v.pipe(
          v.array(
            v.object({
              device_id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('Client ID'),
              ),
            }),
          ),
          v.metadata({
            examples: [
              [
                { device_id: '7cb89288-1fb3-433e-a522-2d087e45988d' },
                { device_id: 'cc9f561a-444d-4083-ab38-0abc6cf2314c' },
              ],
            ],
          }),
        ),
      }),
    )
    .output(PoolMemberResponseSchema),
  patchResourcesResourceIdPoolMembers: oc
    .route({
      method: 'PATCH',
      path: '/resources/{resource_id}/pool_members',
      tags: ['Pool Members'],
      summary: 'Add or Remove Pool Members',
      description:
        "Deprecated. Write `device_membership_criteria` on the Resource instead.\n\nAdds and/or removes individual Clients, leaving every other member of the\npool untouched.\n\nBoth operations are idempotent: adding a Client already in the pool and\nremoving one that isn't are both no-ops. `remove` is applied before `add`,\nso a Client named in both ends up in the pool.\n\nRemoving a Client drops its connections through the pool. Every other connection\nthrough the pool is left alone.\n",
      deprecated: true,
      successDescription: 'Pool Member Response',
    })
    .input(
      v.object({
        resource_id: v.string(),
        pool_members: v.partial(
          v.object({
            add: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Client ID'),
                ),
              ),
              v.description('Client IDs to add to the pool'),
              v.metadata({ examples: [['7cb89288-1fb3-433e-a522-2d087e45988d']] }),
            ),
            remove: v.pipe(
              v.array(
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('Client ID'),
                ),
              ),
              v.description('Client IDs to remove from the pool'),
              v.metadata({ examples: [['cc9f561a-444d-4083-ab38-0abc6cf2314c']] }),
            ),
          }),
        ),
      }),
    )
    .output(PoolMemberResponseSchema),
  getGithubAuthProviders: oc
    .route({
      method: 'GET',
      path: '/github_auth_providers',
      tags: ['GitHub Auth Providers'],
      summary: 'List GitHub Auth Providers',
      successDescription: 'GitHub Auth Provider Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(GitHubAuthProviderListResponseSchema),
  getEntraDirectoriesId: oc
    .route({
      method: 'GET',
      path: '/entra_directories/{id}',
      tags: ['Entra Directories'],
      summary: 'Show Entra Directory',
      successDescription: 'Entra Directory Response',
    })
    .input(v.object({ id: v.string() }))
    .output(EntraDirectoryResponseSchema),
  getSentinelonePostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/sentinelone_posture_providers/{id}',
      tags: ['SentinelOne Posture Providers'],
      summary: 'Show a SentinelOne posture provider',
      successDescription: 'SentinelOne posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SentinelOnePostureProviderResponseSchema),
  putSentinelonePostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/sentinelone_posture_providers/{id}',
      tags: ['SentinelOne Posture Providers'],
      summary: 'Update a SentinelOne posture provider',
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'SentinelOne posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        sentinelone_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['SentinelOne'] }),
            ),
          }),
        ),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema),
  deleteSentinelonePostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/sentinelone_posture_providers/{id}',
      tags: ['SentinelOne Posture Providers'],
      summary: 'Delete a SentinelOne posture provider',
      description:
        'Deletes a SentinelOne posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled SentinelOne\nprovider is left, `sentinelone.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'SentinelOne posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SentinelOnePostureProviderResponseSchema),
  patchSentinelonePostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/sentinelone_posture_providers/{id}',
      tags: ['SentinelOne Posture Providers'],
      summary: 'Update a SentinelOne posture provider',
      description:
        'Renames, enables, or disables a SentinelOne posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled SentinelOne provider is left, `sentinelone.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'SentinelOne posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        sentinelone_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['SentinelOne'] }),
            ),
          }),
        ),
      }),
    )
    .output(SentinelOnePostureProviderResponseSchema),
  getEmailOtpAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/email_otp_auth_providers/{id}',
      tags: ['Email OTP Auth Providers'],
      summary: 'Show Email OTP Auth Provider',
      successDescription: 'Email OTP Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(EmailOTPAuthProviderResponseSchema),
  getOktaDirectoriesId: oc
    .route({
      method: 'GET',
      path: '/okta_directories/{id}',
      tags: ['Okta Directories'],
      summary: 'Show Okta Directory',
      successDescription: 'Okta Directory Response',
    })
    .input(v.object({ id: v.string() }))
    .output(OktaDirectoryResponseSchema),
  getIruDevices: oc
    .route({
      method: 'GET',
      path: '/iru_devices',
      tags: ['Iru Devices'],
      summary: 'List synced Iru devices',
      successDescription: 'Iru device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(IruDeviceListResponseSchema),
  getGroupsId: oc
    .route({
      method: 'GET',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Show Group',
      successDescription: 'Group Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GroupResponseSchema),
  putGroupsId: oc
    .route({
      method: 'PUT',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Update a Group',
      successDescription: 'Group Response',
    })
    .input(
      v.object({
        id: v.string(),
        group: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Group Name'),
              v.metadata({ examples: ['Engineering'] }),
            ),
          }),
        ),
      }),
    )
    .output(GroupResponseSchema),
  deleteGroupsId: oc
    .route({
      method: 'DELETE',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Delete a Group',
      description:
        'Deletes a Group and its memberships.\n\nPolicies that grant the Group are kept, but their `group_id` becomes null and they grant no access. A Policy for a synced Group is linked again automatically if the Group reappears on a later directory sync. The built-in Everyone Group cannot be deleted.\n',
      successDescription: 'Group Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GroupResponseSchema),
  patchGroupsId: oc
    .route({
      method: 'PATCH',
      path: '/groups/{id}',
      tags: ['Groups'],
      summary: 'Update a Group',
      successDescription: 'Group Response',
    })
    .input(
      v.object({
        id: v.string(),
        group: v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Group Name'),
              v.metadata({ examples: ['Engineering'] }),
            ),
          }),
        ),
      }),
    )
    .output(GroupResponseSchema),
  getLogsLogId: oc
    .route({
      method: 'GET',
      path: '/logs/{log_id}',
      tags: ['Logs'],
      summary: 'Show Log',
      description:
        "Fetches a single Log entry by its `log_id`. The entry's type is\ndetermined from the `log_id` itself: its first character identifies\nthe log stream (`c` change, `5` session, `f` flow, `a` api_request).\n",
      successDescription: 'Log Response',
    })
    .input(v.object({ log_id: v.string() }))
    .output(LogResponseSchema),
  getOidcAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/oidc_auth_providers/{id}',
      tags: ['OIDC Auth Providers'],
      summary: 'Show OIDC Auth Provider',
      successDescription: 'OIDC Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(OIDCAuthProviderResponseSchema),
  getSitesSiteIdGateways: oc
    .route({
      method: 'GET',
      path: '/sites/{site_id}/gateways',
      tags: ['Gateways'],
      summary: 'List Gateways',
      successDescription: 'Gateway Response',
    })
    .input(
      v.object({
        site_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        ipv4: v.optional(v.string()),
        ipv6: v.optional(v.string()),
      }),
    )
    .output(GatewaysResponseSchema),
  postSitesSiteIdGateways: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/gateways',
      tags: ['Gateways'],
      summary: 'Provision a Gateway',
      description:
        "Creates a Gateway and mints its single-owner token in one call. The token is returned once here - store it securely. If it's lost, rotate it via `POST /sites/{site_id}/gateways/{gateway_id}/token/rotate` once the Gateway has connected, or delete and re-provision it.\n\nReturning the token requires the `gateway_tokens:write` scope in addition to `gateways:write`. Set `issue_token` to `false` to create the Gateway without a token, which needs only `gateways:write`; mint its token later via `POST /sites/{site_id}/gateways/{gateway_id}/token`.\n\n`name` is optional; a random name is generated when omitted. `ipv4` and `ipv6` are the Gateway's tunnel addresses, allocated from the account's pool when the Gateway row is created - they are always present in this response, before the Gateway has ever connected.\n",
      successStatus: 201,
      successDescription: 'Provisioned Gateway Response',
    })
    .input(
      v.object({
        site_id: v.string(),
        gateway: v.optional(GatewayCreateSchema),
        issue_token: v.optional(
          v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              "Whether to mint the Gateway's token and return it in the response. Requires the `gateway_tokens:write` scope when true.\n",
            ),
          ),
        ),
      }),
    )
    .output(GatewayProvisionResponseSchema),
  getDefenderDevices: oc
    .route({
      method: 'GET',
      path: '/defender_devices',
      tags: ['Defender Devices'],
      summary: 'List synced Defender devices',
      successDescription: 'Defender device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(DefenderDeviceListResponseSchema),
  getPolicies: oc
    .route({
      method: 'GET',
      path: '/policies',
      tags: ['Policies'],
      summary: 'List Policies',
      successDescription: 'Policy Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        group_id: v.optional(v.string()),
        resource_id: v.optional(v.string()),
      }),
    )
    .output(PolicyListResponseSchema),
  postPolicies: oc
    .route({
      method: 'POST',
      path: '/policies',
      tags: ['Policies'],
      summary: 'Create Policy',
      description:
        'Creates a Policy.\n\nA Policy is enabled by default. Pass `is_disabled: true` to create it disabled, so it grants no access until enabled.\n\nEnterprise accounts with the `device_posture` entitlement can include\n`policy.postures`, a boolean expression of `and`, `or`, `not`, and typed\nprovider-field comparisons. Postures and all `policy.conditions` must hold\ntogether. For example:\n\n```json\n{"policy": {"group_id": "00000000-0000-0000-0000-000000000001",\n  "resource_id": "00000000-0000-0000-0000-000000000002",\n  "postures": {"and": [\n    {"field": "intune.enrolled", "op": "is", "value": true},\n    {"field": "intune.compliance_state", "op": "is", "value": "compliant"}\n  ]}}}\n```\n\nNon-empty `conditions` without the `policy_conditions` entitlement return\n403. Omit `postures` or use null for no posture requirement. Non-null\npostures without the entitlement return 403. Invalid expressions return 422 with\ndetails in `validation_errors.postures`. See `PolicyPostureNode` for the\ncomplete field catalog, operator types, platform behavior, and limits.\n`GET /posture_fields` lists the same fields as structured data.\n',
      successStatus: 201,
      successDescription: 'Policy Response',
    })
    .input(PolicyCreateRequestSchema)
    .output(PolicyResponseSchema),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      summary: 'List Logs',
      description:
        "Retrieves Firezone audit, session, network flow, or REST API request logs\nfor the authenticated account. Use this to investigate configuration\nchanges, review session activity, or troubleshoot network access and API\nrequests. Returns a page of log entries, most recent first.\n\n- `change`: audit entries recording each insert, update, or delete event\n  against an account-scoped object, most recent first.\n- `session`: one entry per Client, Gateway, or Portal session created,\n  most recent first.\n- `flow`: one entry per network flow reported by Clients and Gateways,\n  most recently started first.\n- `api_request`: one entry per authenticated REST API request, most\n  recent first.\n\nSelect one log stream with the required `type` argument. Narrow results\nwith `begin` and `end` RFC 3339 timestamps, for example\n`2026-05-26T00:00:00Z`. The inclusive window applies to the entry's\n`timestamp`, or `flow_start` for flows. Non-UTC offsets are converted\nto UTC. The default window is the last 90 days; `begin` must not be\nlater than `end`.\n\nResults can be further narrowed by `actor_id` (every type) or\n`actor_email` (`change`, `session`, and `flow`), which matches the\nemail recorded when the entry was created. API requests are made by\nAPI clients, which have no email, so `actor_email` is not supported\nfor `api_request`.\n\nReturns up to `limit` entries (default 50, maximum 100). Pass the\n`next_page` cursor from the response's `metadata` as `page_cursor`\nto retrieve the next page.\n",
      successDescription: 'Logs Response',
    })
    .input(
      v.object({
        type: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        begin: v.optional(v.string()),
        end: v.optional(v.string()),
        actor_id: v.optional(v.string()),
        actor_email: v.optional(v.string()),
      }),
    )
    .output(LogsResponseSchema),
  getSophosDevices: oc
    .route({
      method: 'GET',
      path: '/sophos_devices',
      tags: ['Sophos Devices'],
      summary: 'List synced Sophos devices',
      successDescription: 'Sophos device response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(SophosDeviceListResponseSchema),
  getActors: oc
    .route({
      method: 'GET',
      path: '/actors',
      tags: ['Actors'],
      summary: 'List Actors',
      successDescription: 'ActorsResponse',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
        email: v.optional(v.string()),
        type: v.optional(v.string()),
      }),
    )
    .output(ActorsResponseSchema),
  postActors: oc
    .route({
      method: 'POST',
      path: '/actors',
      tags: ['Actors'],
      summary: 'Create an Actor',
      description: 'Creates an Actor. Admins can only be created in the portal.',
      successStatus: 201,
      successDescription: 'ActorResponse',
    })
    .input(ActorCreateRequestSchema)
    .output(ActorResponseSchema),
  getOktaDirectories: oc
    .route({
      method: 'GET',
      path: '/okta_directories',
      tags: ['Okta Directories'],
      summary: 'List Okta Directories',
      successDescription: 'Okta Directory Response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        name: v.optional(v.string()),
      }),
    )
    .output(OktaDirectoryListResponseSchema),
  getSantaDevicesId: oc
    .route({
      method: 'GET',
      path: '/santa_devices/{id}',
      tags: ['Santa Devices'],
      summary: 'Show a synced Santa device',
      successDescription: 'Santa device response',
    })
    .input(v.object({ id: v.string() }))
    .output(SantaDeviceResponseSchema),
  getIruPostureProviders: oc
    .route({
      method: 'GET',
      path: '/iru_posture_providers',
      tags: ['Iru Posture Providers'],
      summary: 'List Iru posture providers',
      successDescription: 'Iru posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(IruPostureProviderListResponseSchema),
  getOktaAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/okta_auth_providers/{id}',
      tags: ['Okta Auth Providers'],
      summary: 'Show Okta Auth Provider',
      successDescription: 'Okta Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(OktaAuthProviderResponseSchema),
  getDefenderDevicesDefenderDevice: oc
    .route({
      method: 'GET',
      path: '/defender_devices/{defender_device}',
      tags: ['Defender Devices'],
      summary: 'Show a synced Defender device',
      successDescription: 'Defender device response',
    })
    .input(v.object({ defender_device: v.string() }))
    .output(DefenderDeviceResponseSchema),
  getSophosPostureProvidersId: oc
    .route({
      method: 'GET',
      path: '/sophos_posture_providers/{id}',
      tags: ['Sophos Posture Providers'],
      summary: 'Show a Sophos posture provider',
      successDescription: 'Sophos posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SophosPostureProviderResponseSchema),
  putSophosPostureProvidersId: oc
    .route({
      method: 'PUT',
      path: '/sophos_posture_providers/{id}',
      tags: ['Sophos Posture Providers'],
      summary: 'Update a Sophos posture provider',
      description:
        'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Sophos posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        sophos_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Sophos XDR'] }),
            ),
          }),
        ),
      }),
    )
    .output(SophosPostureProviderResponseSchema),
  deleteSophosPostureProvidersId: oc
    .route({
      method: 'DELETE',
      path: '/sophos_posture_providers/{id}',
      tags: ['Sophos Posture Providers'],
      summary: 'Delete a Sophos posture provider',
      description:
        'Deletes a Sophos posture provider and every device synced from it. This\ncannot be undone. Policies keep their posture rules. Once no enabled Sophos\nprovider is left, `sophos.*` posture rules see every device as not\nenrolled. Returns the deleted provider.\n',
      successDescription: 'Sophos posture provider response',
    })
    .input(v.object({ id: v.string() }))
    .output(SophosPostureProviderResponseSchema),
  patchSophosPostureProvidersId: oc
    .route({
      method: 'PATCH',
      path: '/sophos_posture_providers/{id}',
      tags: ['Sophos Posture Providers'],
      summary: 'Update a Sophos posture provider',
      description:
        'Renames, enables, or disables a Sophos posture provider. Connecting a\nprovider or changing its tenant happens in the web console.\n\nA disabled provider stops syncing, and policies stop trusting its devices.\nOnce no enabled Sophos provider is left, `sophos.*` posture rules see every\ndevice as not enrolled. Enabling requires a verified provider, clears any\nsync error, and queues a device sync.\n',
      successDescription: 'Sophos posture provider response',
    })
    .input(
      v.object({
        id: v.string(),
        sophos_posture_provider: v.partial(
          v.strictObject({
            is_disabled: v.pipe(
              v.boolean(),
              v.description(
                'Whether the provider is disabled. A provider can be enabled only while it is verified.',
              ),
              v.metadata({ examples: [false] }),
            ),
            name: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
              v.description("Name shown to admins, unique across the account's posture providers"),
              v.metadata({ examples: ['Sophos XDR'] }),
            ),
          }),
        ),
      }),
    )
    .output(SophosPostureProviderResponseSchema),
  postSitesSiteIdGatewaysGatewayIdTokenRotate: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/gateways/{gateway_id}/token/rotate',
      tags: ['Gateway Tokens'],
      summary: 'Rotate a single-owner Gateway Token',
      description:
        "Mints a replacement token for the gateway. A current token the gateway has connected with keeps working until the gateway first connects with the replacement or 4 hours elapse, whichever comes first; a token no gateway has ever connected with is replaced immediately. Rotating again before the gateway picks up the replacement replaces only the pending token and never invalidates the one in use. Once the replacement is confirmed the previous token is deleted - rolling the gateway's configuration back to it will strand the gateway.",
      successStatus: 201,
      successDescription: 'New Token Response',
    })
    .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
    .output(GatewayTokenResponseSchema),
  postSitesSiteIdGatewaysGatewayIdToken: oc
    .route({
      method: 'POST',
      path: '/sites/{site_id}/gateways/{gateway_id}/token',
      tags: ['Gateway Tokens'],
      summary: 'Create a single-owner Gateway Token',
      description:
        'Creates a token bound to a single gateway. At most one active token can exist per gateway; if one already exists, this returns 409 Conflict - rotate the token or delete it first instead.',
      successStatus: 201,
      successDescription: 'New Token Response',
    })
    .input(v.object({ site_id: v.string(), gateway_id: v.string() }))
    .output(GatewayTokenResponseSchema),
  getDefenderPostureProviders: oc
    .route({
      method: 'GET',
      path: '/defender_posture_providers',
      tags: ['Defender Posture Providers'],
      summary: 'List Defender posture providers',
      successDescription: 'Defender posture provider response',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
      }),
    )
    .output(DefenderPostureProviderListResponseSchema),
  getGoogleAuthProvidersId: oc
    .route({
      method: 'GET',
      path: '/google_auth_providers/{id}',
      tags: ['Google Auth Providers'],
      summary: 'Show Google Auth Provider',
      successDescription: 'Google Auth Provider Response',
    })
    .input(v.object({ id: v.string() }))
    .output(GoogleAuthProviderResponseSchema),
}
