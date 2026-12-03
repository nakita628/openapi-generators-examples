import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  ActorTokenSchema,
  AllowlistIdentifierSchema,
  BlocklistIdentifierSchema,
  BlocklistIdentifiersSchema,
  Client2Schema,
  ClientSchema,
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceDiscountRedemptionResponseSchema,
  CommercePriceTransitionResponseSchema,
  CommerceSubscriptionItemSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  DomainSchema,
  DomainsSchema,
  EmailAddressSchema,
  EnterpriseConnectionSchema,
  EnterpriseConnectionTestRunResponseSchema,
  EnterpriseConnectionTestRunsSchema,
  EnterpriseConnectionsSchema,
  InstanceCommunicationSchema,
  InstanceProtectSchema,
  InstanceRestrictionsSchema,
  InstanceSchema,
  InvitationSchema,
  JWKSSchema,
  JWTTemplateSchema,
  LogGroupSchema,
  LogSchema,
  LogSchemaListSchema,
  LogSchemaSchema,
  LogWithPayloadSchema,
  MachineSchema,
  MachineScopeSchema,
  OAuthAccessTokenSchema,
  OAuthApplicationSchema,
  OAuthApplicationSettingsSchema,
  OAuthApplicationWithSecretSchema,
  OAuthApplicationsSchema,
  OrganizationDomainSchema,
  OrganizationDomainsSchema,
  OrganizationInvitationSchema,
  OrganizationInvitationsSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
  OrganizationMembershipSchema,
  OrganizationMembershipsSchema,
  OrganizationSchema,
  OrganizationSettingsSchema,
  OrganizationWithLogoSchema,
  OrganizationsSchema,
  PaginatedCommercePlanResponseSchema,
  PaginatedCommerceSubscriptionItemResponseSchema,
  PasswordHasherSchema,
  PermissionSchema,
  PermissionsSchema,
  PhoneNumberSchema,
  ProxyCheckSchema,
  ReassignmentMappingsSchema,
  RedirectURLSchema,
  ReverificationSchema,
  RoleSchema,
  RoleSetSchema,
  RoleSetsSchema,
  RolesSchema,
  SAMLConnectionSchema,
  SAMLConnectionsSchema,
  SessionRefreshSchema,
  SessionSchema,
  SignInTokenSchema,
  SignUpSchema,
  SvixURLSchema,
  TemplateSchema,
  TestingTokenSchema,
  TotalCountSchema,
  TrustedDeviceSchema,
  UserCursorPageSchema,
  UserSchema,
  WaitlistEntrySchema,
} from './components'

export const contract = {
  getPublicInterstitial: oc
    .route({
      method: 'GET',
      path: '/public/interstitial',
      tags: ['Miscellaneous'],
      summary: 'Returns the markup for the interstitial page',
      description:
        "The Clerk interstitial endpoint serves an html page that loads clerk.js in order to check the user's authentication state.\nIt is used by Clerk SDKs when the user's authentication state cannot be immediately determined.",
      successDescription: 'The interstitial page markup',
    })
    .input(
      v.object({
        frontendApi: v.optional(v.string()),
        frontend_api: v.optional(v.string()),
        publishable_key: v.optional(v.string()),
        proxy_url: v.optional(v.string()),
        domain: v.optional(v.string()),
        sign_in_url: v.optional(v.string()),
        use_domain_for_script: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getJwks: oc
    .route({
      method: 'GET',
      path: '/jwks',
      tags: ['JWKS'],
      summary: 'Retrieve the JSON Web Key Set of the instance',
      description: 'Retrieve the JSON Web Key Set of the instance',
      successDescription: 'Get the JSON Web Key Set',
    })
    .output(JWKSSchema),
  getClients: oc
    .route({
      method: 'GET',
      path: '/clients',
      tags: ['Clients'],
      summary: 'List all clients',
      description:
        'Returns a list of all clients. The clients are returned sorted by creation date,\nwith the newest clients appearing first.\nWarning: the endpoint is being deprecated and will be removed in future versions.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(ClientSchema)),
  postClientsVerify: oc
    .route({
      method: 'POST',
      path: '/clients/verify',
      tags: ['Clients'],
      summary: 'Verify a client',
      description: 'Verifies the client in the provided token',
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        token: v.pipe(v.string(), v.description('A JWT that represents the active client.')),
      }),
    )
    .output(ClientSchema),
  getClientsClientId: oc
    .route({
      method: 'GET',
      path: '/clients/{client_id}',
      tags: ['Clients'],
      summary: 'Get a client',
      description: 'Returns the details of a client.',
      successDescription: 'Success',
    })
    .input(v.object({ client_id: v.string() }))
    .output(ClientSchema),
  postClientsClientIdRevoke: oc
    .route({
      method: 'POST',
      path: '/clients/{client_id}/revoke',
      tags: ['Clients'],
      summary: 'Revoke a client',
      description:
        "Permanently revokes a client in a development or production instance, including its active and pending sessions and its linked development browser tokens. Other clients are unaffected. Repeating the request is safe.\nReturns the client with a non-null revoked_at timestamp and no current sessions. Revoked development browser tokens receive dev_browser_unauthenticated on authenticated Frontend API routes. Previously issued session JWTs remain valid until their expiration.\nTo sign in again, the browser must initialize a new client. Unlike Frontend API DELETE /client, this operation requires a backend credential and the target client ID, not the affected browser's cookies.",
      successDescription: 'Success',
    })
    .input(v.object({ client_id: v.string() }))
    .output(Client2Schema),
  postEmailAddresses: oc
    .route({
      method: 'POST',
      path: '/email_addresses',
      tags: ['Email Addresses'],
      summary: 'Create an email address',
      description: 'Create a new email address',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        email_address: v.pipe(
          v.string(),
          v.description(
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('When created, the email address will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this email address as the primary email address for the user.\nDefault: false, unless it is the first email address.',
            ),
          ),
        ),
        notify_primary_email_address_changed: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "If set to `true` and the email address is created as the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
          ),
        ),
      }),
    )
    .output(EmailAddressSchema),
  getEmailAddressesEmailAddressId: oc
    .route({
      method: 'GET',
      path: '/email_addresses/{email_address_id}',
      tags: ['Email Addresses'],
      summary: 'Retrieve an email address',
      description: 'Returns the details of an email address.',
      successDescription: 'Success',
    })
    .input(v.object({ email_address_id: v.string() }))
    .output(EmailAddressSchema),
  deleteEmailAddressesEmailAddressId: oc
    .route({
      method: 'DELETE',
      path: '/email_addresses/{email_address_id}',
      tags: ['Email Addresses'],
      summary: 'Delete an email address',
      description: 'Delete the email address with the given ID',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ email_address_id: v.string() }))
    .output(DeletedObjectSchema),
  patchEmailAddressesEmailAddressId: oc
    .route({
      method: 'PATCH',
      path: '/email_addresses/{email_address_id}',
      tags: ['Email Addresses'],
      summary: 'Update an email address',
      description: 'Updates an email address.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        email_address_id: v.string(),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The email address will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Set this email address as the primary email address for the user.'),
          ),
        ),
        notify_primary_email_address_changed: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), false),
            v.description(
              "If set to `true` and this update makes the email address the user's new primary,\nthe previous primary email address is notified of the change.\nBy default, no notification is sent.",
            ),
          ),
        ),
      }),
    )
    .output(EmailAddressSchema),
  postEmailAddressesEmailAddressIdPrepareVerification: oc
    .route({
      method: 'POST',
      path: '/email_addresses/{email_address_id}/prepare_verification',
      tags: ['Email Addresses'],
      summary: 'Send a verification code to an email address',
      description:
        'Sends a one-time code to the given email address so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      successDescription:
        'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
    })
    .input(v.object({ email_address_id: v.string() }))
    .output(
      v.partial(
        v.strictObject({
          object: v.pipe(v.string(), v.description('The type of the verification object.')),
          id: v.pipe(
            v.string(),
            v.description('The ID of the verification. Pass this to attempt_verification.'),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'The status of the verification (unverified, verified, expired, or failed).',
            ),
          ),
          strategy: v.pipe(
            v.string(),
            v.description('The verification strategy (email_code or phone_code).'),
          ),
          attempts: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The number of attempts made against this verification.'),
          ),
          expire_at: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Unix timestamp (milliseconds) at which the code expires.'),
          ),
          channel: v.pipe(
            v.nullable(v.string()),
            v.description('The channel the code was sent over (phone numbers only).'),
          ),
        }),
      ),
    ),
  postEmailAddressesEmailAddressIdAttemptVerification: oc
    .route({
      method: 'POST',
      path: '/email_addresses/{email_address_id}/attempt_verification',
      tags: ['Email Addresses'],
      summary: 'Verify a code sent to an email address',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code\nis correct and the email address is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified email address is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      successDescription:
        'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
    })
    .input(
      v.object({
        email_address_id: v.string(),
        verification_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the verification to check, such as one returned by prepare_verification',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('The verification code that was sent to the email address'),
        ),
        honor_lockout: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          object: v.pipe(v.string(), v.description('The type of the verification object.')),
          id: v.pipe(
            v.string(),
            v.description('The ID of the verification. Pass this to attempt_verification.'),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'The status of the verification (unverified, verified, expired, or failed).',
            ),
          ),
          strategy: v.pipe(
            v.string(),
            v.description('The verification strategy (email_code or phone_code).'),
          ),
          attempts: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The number of attempts made against this verification.'),
          ),
          expire_at: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Unix timestamp (milliseconds) at which the code expires.'),
          ),
          channel: v.pipe(
            v.nullable(v.string()),
            v.description('The channel the code was sent over (phone numbers only).'),
          ),
        }),
      ),
    ),
  putUsersUserIdEmailAddress: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/email_address',
      tags: ['Email Addresses'],
      summary: "Replace a user's email address",
      description:
        "Replaces all of the user's email addresses with a single primary email address.\nBy default the new email address is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the address is\nneither usable for sign-in nor locked. Any existing email addresses are deleted.\nIf an existing email address is linked to a connected account, the request is rejected; remove\nthe connected account first.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified email address cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing email addresses leaves them unable to\nauthenticate — and unable to verify the new address, since that requires signing in. Recovery\nthen requires another admin API call.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        email_address: v.pipe(
          v.string(),
          v.description(
            'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          ),
        ),
        identification_status: v.optional(
          v.pipe(
            v.optional(v.picklist(['verified', 'reserved', 'unverified']), 'verified'),
            v.description(
              'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
            ),
          ),
        ),
        notify_primary_email_address_changed: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), false),
            v.description(
              "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
            ),
          ),
        ),
      }),
    )
    .output(EmailAddressSchema),
  postPhoneNumbers: oc
    .route({
      method: 'POST',
      path: '/phone_numbers',
      tags: ['Phone Numbers'],
      summary: 'Create a phone number',
      description: 'Create a new phone number',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        phone_number: v.pipe(
          v.string(),
          v.description(
            'The new phone number. Must adhere to the E.164 standard for phone number format.',
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('When created, the phone number will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this phone number as the primary phone number for the user. Default: false, unless it is the first phone number.',
            ),
          ),
        ),
        reserved_for_second_factor: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Create this phone number as reserved for multi-factor authentication. The phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            ),
          ),
        ),
      }),
    )
    .output(PhoneNumberSchema),
  getPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'GET',
      path: '/phone_numbers/{phone_number_id}',
      tags: ['Phone Numbers'],
      summary: 'Retrieve a phone number',
      description: 'Returns the details of a phone number',
      successDescription: 'Success',
    })
    .input(v.object({ phone_number_id: v.string() }))
    .output(PhoneNumberSchema),
  deletePhoneNumbersPhoneNumberId: oc
    .route({
      method: 'DELETE',
      path: '/phone_numbers/{phone_number_id}',
      tags: ['Phone Numbers'],
      summary: 'Delete a phone number',
      description: 'Delete the phone number with the given ID',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ phone_number_id: v.string() }))
    .output(DeletedObjectSchema),
  patchPhoneNumbersPhoneNumberId: oc
    .route({
      method: 'PATCH',
      path: '/phone_numbers/{phone_number_id}',
      tags: ['Phone Numbers'],
      summary: 'Update a phone number',
      description: 'Updates a phone number',
      successDescription: 'Success',
    })
    .input(
      v.object({
        phone_number_id: v.string(),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('The phone number will be marked as verified.'),
          ),
        ),
        primary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Set this phone number as the primary phone number for the user.'),
          ),
        ),
        reserved_for_second_factor: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Set this phone number as reserved for multi-factor authentication.\nThe phone number must also be verified.\nIf there are no other reserved second factors, the phone number will be set as the default second factor.',
            ),
          ),
        ),
      }),
    )
    .output(PhoneNumberSchema),
  postPhoneNumbersPhoneNumberIdPrepareVerification: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/{phone_number_id}/prepare_verification',
      tags: ['Phone Numbers'],
      summary: 'Send a verification code to a phone number',
      description:
        'Sends a one-time code to the given phone number so that a backend can\nverify the user controls it (for example, in a custom, backend-driven\nsign-in flow). The code is tracked on its own verification; confirm it\nwith attempt_verification.',
      successDescription:
        'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
    })
    .input(v.object({ phone_number_id: v.string() }))
    .output(
      v.partial(
        v.strictObject({
          object: v.pipe(v.string(), v.description('The type of the verification object.')),
          id: v.pipe(
            v.string(),
            v.description('The ID of the verification. Pass this to attempt_verification.'),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'The status of the verification (unverified, verified, expired, or failed).',
            ),
          ),
          strategy: v.pipe(
            v.string(),
            v.description('The verification strategy (email_code or phone_code).'),
          ),
          attempts: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The number of attempts made against this verification.'),
          ),
          expire_at: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Unix timestamp (milliseconds) at which the code expires.'),
          ),
          channel: v.pipe(
            v.nullable(v.string()),
            v.description('The channel the code was sent over (phone numbers only).'),
          ),
        }),
      ),
    ),
  postPhoneNumbersPhoneNumberIdAttemptVerification: oc
    .route({
      method: 'POST',
      path: '/phone_numbers/{phone_number_id}/attempt_verification',
      tags: ['Phone Numbers'],
      summary: 'Verify a code sent to a phone number',
      description:
        'Checks a one-time code against the verification identified by\nverification_id, and returns the verification with its updated status\n(`verified`, `unverified`, `expired`, or `failed`) and attempt count, so a\nbackend driving its own frontend can react on every attempt — an incorrect\nor expired code is reported through the status, not as an error. Resubmitting\na verification whose code was already accepted is rejected with a\n`verification_already_verified` error. If the code for this verification\ncould not be sent (the SMS provider refused or failed the send after\nprepare_verification had returned), the attempt is rejected with a\n`verification_code_not_sent` error and no attempt is counted; call\nprepare_verification again to send a new code. If too many codes have been\nchecked for this phone number recently, the attempt is rejected with a\n`verification_code_too_many_attempts` error and no attempt is counted; the\nlimit is per phone number, so wait for the `Retry-After` period rather than\nsending a new code. If the code\nis correct and the phone number is not already verified, it is also marked\nas verified as a side effect (just as it would be in a frontend verification\nflow); an already verified phone number is left unchanged. It never creates\na session; to sign the user in afterwards, mint a sign-in token.',
      successDescription:
        'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
    })
    .input(
      v.object({
        phone_number_id: v.string(),
        verification_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the verification to check, such as one returned by prepare_verification',
          ),
        ),
        code: v.pipe(
          v.string(),
          v.description('The verification code that was sent to the phone number'),
        ),
        honor_lockout: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({
          object: v.pipe(v.string(), v.description('The type of the verification object.')),
          id: v.pipe(
            v.string(),
            v.description('The ID of the verification. Pass this to attempt_verification.'),
          ),
          status: v.pipe(
            v.string(),
            v.description(
              'The status of the verification (unverified, verified, expired, or failed).',
            ),
          ),
          strategy: v.pipe(
            v.string(),
            v.description('The verification strategy (email_code or phone_code).'),
          ),
          attempts: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('The number of attempts made against this verification.'),
          ),
          expire_at: v.pipe(
            v.nullable(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('Unix timestamp (milliseconds) at which the code expires.'),
          ),
          channel: v.pipe(
            v.nullable(v.string()),
            v.description('The channel the code was sent over (phone numbers only).'),
          ),
        }),
      ),
    ),
  putUsersUserIdPhoneNumber: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/phone_number',
      tags: ['Phone Numbers'],
      summary: "Replace a user's phone number",
      description:
        "Replaces all of the user's phone numbers with a single primary phone number.\nBy default the new phone number is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the phone number is\nneither usable for sign-in nor locked. The new phone number is never reserved for\nsecond factor. Any existing phone numbers are deleted; replacing a phone number that is reserved\nfor second factor disables the user's MFA.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified phone number cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing phone numbers leaves them unable to authenticate —\nand unable to verify the new number, since that requires signing in. Recovery then requires\nanother admin API call.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        phone_number: v.pipe(
          v.string(),
          v.description(
            'The new phone number. Must adhere to the E.164 standard for phone number format.',
          ),
        ),
        identification_status: v.optional(
          v.pipe(
            v.optional(v.picklist(['verified', 'reserved', 'unverified']), 'verified'),
            v.description(
              'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
            ),
          ),
        ),
      }),
    )
    .output(PhoneNumberSchema),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/sessions',
      tags: ['Sessions'],
      summary: 'List all sessions',
      description:
        'Returns a list of sessions matching the provided criteria.\nThe sessions are returned sorted by creation date, with the newest sessions appearing first.\n\nNote: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.\n\n**Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however\nmoving forward at least one of `client_id` or `user_id` parameters should be provided.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        client_id: v.optional(v.string()),
        user_id: v.optional(v.string()),
        status: v.optional(
          v.picklist(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked']),
        ),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(SessionSchema)),
  postSessions: oc
    .route({
      method: 'POST',
      path: '/sessions',
      tags: ['Sessions'],
      summary: 'Create a new active session',
      description:
        'Create a new active session for the provided user ID.\n\n**This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,\nwe recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.pipe(v.string(), v.description('The ID representing the user')),
        active_organization_id: v.optional(
          v.pipe(
            v.string(),
            v.description('The ID of the organization to set as active for this session'),
          ),
        ),
      }),
    )
    .output(SessionSchema),
  getSessionsSessionId: oc
    .route({
      method: 'GET',
      path: '/sessions/{session_id}',
      tags: ['Sessions'],
      summary: 'Retrieve a session',
      description: 'Retrieve the details of a session',
      successDescription: 'Success',
    })
    .input(v.object({ session_id: v.string() }))
    .output(SessionSchema),
  patchSessionsSessionId: oc
    .route({
      method: 'PATCH',
      path: '/sessions/{session_id}',
      tags: ['Sessions'],
      summary: 'Update a session',
      description:
        "Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.\n\n`expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.\n\nOnly active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.\n\nTake the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.\n\nRequires a plan that includes custom session duration.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        session_id: v.string(),
        expire_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
          ),
        ),
      }),
    )
    .output(SessionSchema),
  postSessionsSessionIdRefresh: oc
    .route({
      method: 'POST',
      path: '/sessions/{session_id}/refresh',
      tags: ['Sessions'],
      summary: 'Refresh a session',
      description:
        'Refreshes a session by creating a new session token. A 401 is returned when there\nare validation errors, which signals the SDKs to fall back to the handshake flow.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        session_id: v.string(),
        expired_token: v.pipe(
          v.string(),
          v.description(
            'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
          ),
        ),
        refresh_token: v.pipe(
          v.string(),
          v.description(
            "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
          ),
        ),
        request_origin: v.pipe(v.string(), v.description('The origin of the request.')),
        request_headers: v.optional(
          v.pipe(v.nullable(v.any()), v.description('The headers of the request.')),
        ),
        format: v.optional(
          v.pipe(
            v.optional(v.nullable(v.picklist(['token', 'cookie'])), 'token'),
            v.description('The format of the response.'),
          ),
        ),
        request_originating_ip: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The IP address of the request.')),
        ),
      }),
    )
    .output(SessionRefreshSchema),
  getSessionsSessionIdReverificationsReverificationId: oc
    .route({
      method: 'GET',
      path: '/sessions/{session_id}/reverifications/{reverification_id}',
      tags: ['Sessions'],
      summary: 'Retrieve a reverification',
      description:
        "Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).\n",
      successDescription: 'Success',
    })
    .input(v.object({ session_id: v.string(), reverification_id: v.string() }))
    .output(ReverificationSchema),
  postSessionsSessionIdRevoke: oc
    .route({
      method: 'POST',
      path: '/sessions/{session_id}/revoke',
      tags: ['Sessions'],
      summary: 'Revoke a session',
      description:
        'Sets the status of a session as "revoked", which is an unauthenticated state.\nIn multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        session_id: v.string(),
        reset_device_trust: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
            ),
          ),
        ),
        reset_client_trust: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
      }),
    )
    .output(SessionSchema),
  postSessionsSessionIdTokens: oc
    .route({
      method: 'POST',
      path: '/sessions/{session_id}/tokens',
      tags: ['Sessions'],
      summary: 'Create a session token',
      description: 'Creates a session JSON Web Token (JWT) based on a session.',
    })
    .input(
      v.object({
        session_id: v.string(),
        expires_in_seconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the default session token lifetime.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ object: v.literal('token'), jwt: v.string() }))),
  postSessionsSessionIdTokensTemplateName: oc
    .route({
      method: 'POST',
      path: '/sessions/{session_id}/tokens/{template_name}',
      tags: ['Sessions'],
      summary: 'Create a session token from a JWT template',
      description:
        'Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance',
    })
    .input(
      v.object({
        session_id: v.string(),
        template_name: v.string(),
        expires_in_seconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('Use this parameter to override the JWT lifetime.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ object: v.literal('token'), jwt: v.string() }))),
  getTemplatesTemplateType: oc
    .route({
      method: 'GET',
      path: '/templates/{template_type}',
      tags: ['Email & SMS Templates'],
      summary: 'List all templates',
      description:
        'Returns a list of all templates.\nThe templates are returned sorted by position.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(TemplateSchema)),
  getTemplatesTemplateTypeSlug: oc
    .route({
      method: 'GET',
      path: '/templates/{template_type}/{slug}',
      tags: ['Email & SMS Templates'],
      summary: 'Retrieve a template',
      description: 'Returns the details of a template',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
    .output(TemplateSchema),
  putTemplatesTemplateTypeSlug: oc
    .route({
      method: 'PUT',
      path: '/templates/{template_type}/{slug}',
      tags: ['Email & SMS Templates'],
      summary: 'Update a template for a given type and slug',
      description: 'Updates the existing template of the given type and slug',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        slug: v.string(),
        name: v.optional(
          v.pipe(v.string(), v.description('The user-friendly name of the template')),
        ),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
        ),
        markup: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The editor markup used to generate the body of the template'),
          ),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('The template body before variable interpolation')),
        ),
        delivered_by_clerk: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        ),
        from_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
        reply_to_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
      }),
    )
    .output(TemplateSchema),
  postTemplatesTemplateTypeSlugRevert: oc
    .route({
      method: 'POST',
      path: '/templates/{template_type}/{slug}/revert',
      tags: ['Email & SMS Templates'],
      summary: 'Revert a template',
      description: 'Reverts an updated template to its default state',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ template_type: v.picklist(['email', 'sms']), slug: v.string() }))
    .output(TemplateSchema),
  postTemplatesTemplateTypeSlugPreview: oc
    .route({
      method: 'POST',
      path: '/templates/{template_type}/{slug}/preview',
      tags: ['Email & SMS Templates'],
      summary: 'Preview changes to a template',
      description: 'Returns a preview of a template for a given template_type, slug and body',
      deprecated: true,
    })
    .input(
      v.object({
        template_type: v.string(),
        slug: v.string(),
        subject: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The email subject.\nApplicable only to email templates.'),
          ),
        ),
        body: v.optional(
          v.pipe(v.string(), v.description('The template body before variable interpolation')),
        ),
        from_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the From email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
        reply_to_email_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The local part of the Reply To email address that will be used for emails.\nFor example, in the address 'hello@example.com', the local part is 'hello'.\nApplicable only to email templates.",
            ),
          ),
        ),
      }),
    )
    .output(v.object({})),
  postTemplatesTemplateTypeSlugToggleDelivery: oc
    .route({
      method: 'POST',
      path: '/templates/{template_type}/{slug}/toggle_delivery',
      tags: ['Email & SMS Templates'],
      summary: 'Toggle the delivery by Clerk for a template of a given type and slug',
      description:
        'Toggles the delivery by Clerk for a template of a given type and slug.\nIf disabled, Clerk will not deliver the resulting email or SMS.\nThe app developer will need to listen to the `email.created` or `sms.created` webhooks in order to handle delivery themselves.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(
      v.object({
        template_type: v.picklist(['email', 'sms']),
        slug: v.string(),
        delivered_by_clerk: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether Clerk should deliver emails or SMS messages based on the current template',
            ),
          ),
        ),
      }),
    )
    .output(TemplateSchema),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List all users',
      description:
        'Returns a list of all users.\nThe users are returned sorted by creation date, with the newest users appearing first.\n\nTo walk more than a few pages, paginate with `starting_after` rather than `offset`.\nA cursor page costs the same no matter how far into the list it sits, while a large `offset`\nhas to walk and discard every row before it, so it gets progressively slower and eventually\ntimes out. Cursor pagination requires the `created_at` ordering, which is the default.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        web3_wallet: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        email_address_query: v.optional(v.string()),
        phone_number_query: v.optional(v.string()),
        username_query: v.optional(v.string()),
        name_query: v.optional(v.string()),
        banned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        last_active_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_sign_in_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_sign_in_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        provider: v.optional(v.string()),
        provider_user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        metadata: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.maxLength(10),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        starting_after: v.optional(v.string()),
        pagination: v.optional(v.picklist(['offset', 'cursor'])),
        ending_before: v.optional(v.string()),
        remaining_count: v.optional(v.picklist(['100', '1000', '10000', 'exact'])),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
      }),
    )
    .output(v.union([v.array(UserSchema), UserCursorPageSchema])),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a new user',
      description:
        'Creates a new user. Your user management settings determine how you should setup your user model.\n\nBy default, any email address and phone number created using this method is marked as verified. Use the `email_address_identification_status` and `phone_number_identification_status` arrays to instead create some or all of them as reserved (unverified but usable for sign-in and locked so no other user can claim them).\n\nNote: If you are performing a migration, check out our guide on [zero downtime migrations](https://clerk.com/docs/deployments/migrate-overview).\n\nThe following rate limit rules apply to this endpoint: 1000 requests per 10 seconds for production instances and 100 requests per 10 seconds for development instances',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          external_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
            ),
          ),
          first_name: v.pipe(
            v.nullable(v.string()),
            v.description('The first name to assign to the user'),
          ),
          last_name: v.pipe(
            v.nullable(v.string()),
            v.description('The last name to assign to the user'),
          ),
          locale: v.pipe(
            v.nullable(v.string()),
            v.description('The locale to assign to the user (e.g., "en-US", "fr-FR")'),
          ),
          timezone: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
            ),
          ),
          email_address: v.pipe(
            v.array(v.string()),
            v.description(
              "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
            ),
          ),
          email_address_identification_status: v.pipe(
            v.array(v.picklist(['verified', 'reserved'])),
            v.description(
              'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
            ),
          ),
          phone_number: v.pipe(
            v.array(v.string()),
            v.description(
              "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
            ),
          ),
          phone_number_identification_status: v.pipe(
            v.array(v.picklist(['verified', 'reserved'])),
            v.description(
              'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
            ),
          ),
          web3_wallet: v.pipe(
            v.array(v.string()),
            v.description(
              "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
            ),
          ),
          username: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The username to give to the user.\nIt must be unique across your instance.',
            ),
          ),
          password: v.pipe(
            v.nullable(v.string()),
            v.description(
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
            ),
          ),
          password_digest: v.pipe(
            v.nullable(v.string()),
            v.description(
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
            ),
          ),
          password_hasher: PasswordHasherSchema,
          skip_password_checks: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
            ),
          ),
          skip_password_requirement: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
            ),
          ),
          skip_restriction_checks: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
            ),
          ),
          totp_secret: v.pipe(
            v.nullable(v.string()),
            v.description(
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
            ),
          ),
          backup_codes: v.pipe(
            v.array(v.string()),
            v.description(
              'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
            ),
          ),
          public_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
            ),
          ),
          private_metadata: v.pipe(
            v.any(),
            v.description('Metadata saved on the user, that is only visible to your Backend API'),
          ),
          unsafe_metadata: v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            ),
          ),
          delete_self_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('If enabled, user can delete themselves via FAPI.\n'),
          ),
          legal_accepted_at: v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
          skip_legal_checks: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
            ),
          ),
          skip_user_requirement: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
            ),
          ),
          create_organization_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description('If enabled, user can create organizations via FAPI.\n'),
          ),
          create_organizations_limit: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The maximum number of organizations the user can create. 0 means unlimited.\n',
            ),
          ),
          created_at: v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
          bypass_client_trust: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
            ),
          ),
          banned: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
            ),
          ),
          locked: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
            ),
          ),
        }),
      ),
    )
    .output(UserSchema),
  getUsersCount: oc
    .route({
      method: 'GET',
      path: '/users/count',
      tags: ['Users'],
      summary: 'Count users',
      description: 'Returns a total count of all users that match the given filtering criteria.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        external_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        web3_wallet: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        email_address_query: v.optional(v.string()),
        phone_number_query: v.optional(v.string()),
        username_query: v.optional(v.string()),
        name_query: v.optional(v.string()),
        banned: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        last_active_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_since: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_sign_in_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_sign_in_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        provider: v.optional(v.string()),
        provider_user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(TotalCountSchema),
  getUsersUserId: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Retrieve a user',
      description: 'Retrieve the details of a user',
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  deleteUsersUserId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Delete a user',
      description: 'Delete the specified user',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ user_id: v.string() }))
    .output(DeletedObjectSchema),
  patchUsersUserId: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}',
      tags: ['Users'],
      summary: 'Update a user',
      description:
        "Update a user's attributes.\n\nYou can set the user's primary contact identifiers (email address and phone numbers) by updating the `primary_email_address_id` and `primary_phone_number_id` attributes respectively.\nBoth IDs should correspond to verified identifications that belong to the user.\n\nYou can remove a user's username by setting the username attribute to null or the blank string \"\".\nThis is a destructive action; the identification will be deleted forever.\nUsernames can be removed only if they are optional in your instance settings and there's at least one other identifier which can be used for authentication.\n\nThis endpoint allows changing a user's password. When passing the `password` parameter directly you have two further options.\nYou can ignore the password policy checks for your instance by setting the `skip_password_checks` parameter to `true`.\nYou can also choose to sign the user out of all their active sessions on any device once the password is updated. Just set `sign_out_of_other_sessions` to `true`.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
            ),
          ),
        ),
        first_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The first name to assign to the user')),
        ),
        last_name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The last name to assign to the user')),
        ),
        locale: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The locale to assign to the user (e.g., "en-US", "fr-FR")'),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
            ),
          ),
        ),
        primary_email_address_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
            ),
          ),
        ),
        notify_primary_email_address_changed: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), false),
            v.description(
              'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
            ),
          ),
        ),
        primary_phone_number_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
            ),
          ),
        ),
        primary_web3_wallet_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
            ),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The username to give to the user.\nIt must be unique across your instance.',
            ),
          ),
        ),
        profile_image_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The ID of the image to set as the user's profile image"),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
            ),
          ),
        ),
        password_digest: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
            ),
          ),
        ),
        password_hasher: v.optional(PasswordHasherSchema),
        skip_password_checks: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
            ),
          ),
        ),
        sign_out_of_other_sessions: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
            ),
          ),
        ),
        reset_device_trust: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
            ),
          ),
        ),
        reset_client_trust: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        totp_secret: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
            ),
          ),
        ),
        backup_codes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
            ),
          ),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        unsafe_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        delete_self_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, the user can delete themselves with the Frontend API.'),
          ),
        ),
        create_organization_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, the user can create organizations with the Frontend API.'),
          ),
        ),
        legal_accepted_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        skip_legal_checks: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
            ),
          ),
        ),
        create_organizations_limit: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description(
              'The maximum number of organizations the user can create. 0 means unlimited.',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        bypass_client_trust: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
            ),
          ),
        ),
      }),
    )
    .output(UserSchema),
  postUsersUserIdBan: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/ban',
      tags: ['Users'],
      summary: 'Ban a user',
      description:
        'Marks the given user as banned, which means that all their sessions and OAuth grants are revoked and they are not allowed to sign in again. Revoked OAuth grants are not restored if the user is unbanned.',
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  postUsersUserIdUnban: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/unban',
      tags: ['Users'],
      summary: 'Unban a user',
      description: 'Removes the ban mark from the given user.',
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  postUsersBan: oc
    .route({
      method: 'POST',
      path: '/users/ban',
      tags: ['Users'],
      summary: 'Ban multiple users',
      description:
        'Marks multiple users as banned, which means that all their sessions are revoked and they are not allowed to sign in again.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
          v.description('Array of user IDs to ban'),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  postUsersUnban: oc
    .route({
      method: 'POST',
      path: '/users/unban',
      tags: ['Users'],
      summary: 'Unban multiple users',
      description: 'Removes the ban mark from multiple users.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_ids: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(50)),
          v.description('Array of user IDs to unban'),
        ),
      }),
    )
    .output(v.array(UserSchema)),
  postUsersUserIdLock: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/lock',
      tags: ['Users'],
      summary: 'Lock a user',
      description:
        "Marks the given user as locked, which means they are not allowed to sign in again until the lock expires.\nLock duration can be configured in the instance's restrictions settings.",
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  postUsersUserIdUnlock: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/unlock',
      tags: ['Users'],
      summary: 'Unlock a user',
      description: 'Removes the lock from the given user.',
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  postUsersUserIdMerge: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/merge',
      tags: ['Users'],
      summary: 'Merge another user into this user',
      description:
        "Moves the identifications, connected accounts, passkeys, TOTP, backup codes, organization\nmemberships, membership requests, suggestions and metadata of the user in `from_user_id` onto the\nuser in the path, then deletes the `from_user_id` user.\nWhere both users have a value, the user in the path keeps its own. First and last name, profile\nimage, `external_id`, and the password are taken from the `from_user_id` user only where the user in\nthe path has none, so if it has no password, the `from_user_id` user's password signs in to it\nafterwards. When both users have the same\nidentifier, the verified copy is kept. The `from_user_id` user's sessions are revoked.\nWith `dry_run`, the merge is computed and returned but nothing is changed.\n\nA merge cannot be undone. The response's `deleted_user` is the `from_user_id` user as it was before\nthe merge, so store it if you may need it. It does not include passwords, TOTP secrets, backup codes,\npasskeys or connected-account tokens, which cannot be restored. Use `dry_run` to preview a merge.\n\nThe merge sends a `user.merged` webhook alongside `user.updated` and `user.deleted`. Webhooks are not\ndelivered in order, so `user.updated` (the user now owning the `from_user_id` user's emails) can arrive\nbefore `user.deleted`; handle `user.merged` by moving the `from_user_id` user's data to the user rather\nthan relying on that order. Moved organization memberships keep their ID, so their\n`organizationMembership.updated` webhook carries the same membership ID with a different user.\n\nSome users cannot be merged. The request then fails with a 409 `user_merge_not_allowed` error whose\n`meta.reasons` lists every reason that applies:\n- `user_banned`, `from_user_banned`: either user is banned.\n- `user_directory_managed`, `from_user_directory_managed`: either user is linked to a SCIM directory.\n- `from_user_enterprise_account`: the `from_user_id` user has a SAML or enterprise SSO account.\n- `from_user_billing_payer`: the `from_user_id` user is a billing payer.\n- `from_user_student_pack`: the `from_user_id` user has claimed a student pack.\n- `too_many_resources`: the users have too many identifications and organization memberships, requests\n  and suggestions combined to merge in one request. This reason is returned on its own.\n- `same_user`: `from_user_id` is the user in the path.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        from_user_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the user to merge into the user in the path. This user is deleted.',
          ),
        ),
        dry_run: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description('Return the merged user without changing anything.'),
          ),
        ),
      }),
    )
    .output(v.strictObject({ user: UserSchema, deleted_user: UserSchema })),
  postUsersUserIdProfileImage: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/profile_image',
      tags: ['Users'],
      summary: 'Set user profile image',
      description: "Update a user's profile image",
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  deleteUsersUserIdProfileImage: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/profile_image',
      tags: ['Users'],
      summary: 'Delete user profile image',
      description: "Delete a user's profile image",
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(UserSchema),
  putUsersUserIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/users/{user_id}/metadata',
      tags: ['Users'],
      summary: "Replace a user's metadata",
      description:
        "Replace a user's metadata attributes with the provided values.\n\nUnlike `PATCH /v1/users/{user_id}/metadata` (merge semantics), this endpoint\nreplaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are\nleft unchanged.\n\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you\nexplicitly intend to overwrite a metadata field wholesale.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
        unsafe_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            ),
          ),
        ),
      }),
    )
    .output(UserSchema),
  patchUsersUserIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/users/{user_id}/metadata',
      tags: ['Users'],
      summary: "Merge and update a user's metadata",
      description:
        "Update a user's metadata attributes by merging existing values with the provided parameters.\n\nThis endpoint behaves differently than the *Update a user* endpoint.\nMetadata values will not be replaced entirely.\nInstead, a deep merge will be performed.\nDeep means that any nested JSON objects will be merged as well.\n\nYou can remove metadata keys at any level by setting their value to `null`.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        unsafe_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            ),
          ),
        ),
      }),
    )
    .output(UserSchema),
  getUsersUserIdBillingSubscription: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/billing/subscription',
      tags: ['Users', 'Billing'],
      summary: "Retrieve a user's billing subscription",
      description:
        'Retrieves the billing subscription for the specified user.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the user is subscribed to.',
      successDescription: 'A commerce subscription.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(CommerceSubscriptionSchema),
  getUsersUserIdBillingCredits: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/billing/credits',
      tags: ['Users', 'Billing'],
      summary: "Retrieve a user's credit balance",
      description:
        'Retrieves the current credit balance for the specified user.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges',
      successDescription: "A payer's credit balance.",
    })
    .input(v.object({ user_id: v.string() }))
    .output(CommerceCreditBalanceResponseSchema),
  postUsersUserIdBillingCredits: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/billing/credits',
      tags: ['Users', 'Billing'],
      summary: "Adjust a user's credit balance",
      description:
        'Increases or decreases the credit balance for the specified user.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      successDescription: 'A credit ledger entry.',
    })
    .input(
      v.object({
        user_id: v.string(),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The credit amount in cents. Must be greater than zero.'),
        ),
        action: v.pipe(
          v.picklist(['increase', 'decrease']),
          v.description('Whether to increase or decrease the credit balance.'),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code (e.g. "USD"). Defaults to USD if not provided.'),
          ),
        ),
        idempotency_key: v.pipe(
          v.string(),
          v.description(
            'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
          ),
        ),
        note: v.optional(
          v.pipe(v.string(), v.description('An optional note to attach to the ledger entry.')),
        ),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema),
  getUsersUserIdOauthAccessTokensProvider: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/oauth_access_tokens/{provider}',
      tags: ['Users'],
      summary: 'Retrieve the OAuth access token of a user',
      description:
        'Fetch the corresponding OAuth access token for a user that has previously authenticated with a particular OAuth provider.\nFor OAuth 2.0, if the access token has expired and we have a corresponding refresh token, the access token will be refreshed transparently the new one will be returned.\nIf another request is still refreshing the token, this endpoint may return HTTP 409 with the `resource_locked` error code. Retry the request after a short delay.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        provider: v.string(),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OAuthAccessTokenSchema),
  getUsersUserIdOrganizationMemberships: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/organization_memberships',
      tags: ['Users'],
      summary: 'Retrieve all memberships for a user',
      description: "Retrieve a paginated list of the user's organization memberships",
      successDescription: 'A list of organization memberships',
    })
    .input(
      v.object({
        user_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipsSchema),
  getUsersUserIdOrganizationInvitations: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/organization_invitations',
      tags: ['Users'],
      summary: 'Retrieve all invitations for a user',
      description: "Retrieve a paginated list of the user's organization invitations",
      successDescription: 'A list of organization invitations with public organization data',
    })
    .input(
      v.object({
        user_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema),
  postUsersUserIdRemovePassword: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/remove_password',
      tags: ['Users'],
      summary: "Remove a user's password",
      description:
        "Removes the password credential from the given user. This is a privileged operation and does not require the user's current password. Password removal is allowed even when the user has no other sign-in method configured.\n\nIf the user does not have a password, the user is returned unchanged and no password-deletion or user-update event is emitted. By default, existing sessions remain active. Set `sign_out_of_other_sessions` to `true` to revoke sessions active when the request is processed.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.string(),
        sign_out_of_other_sessions: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "Set to `true` to revoke all of the user's active sessions after removing the password.",
            ),
          ),
        ),
      }),
    )
    .output(UserSchema),
  postUsersUserIdVerifyPassword: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/verify_password',
      tags: ['Users'],
      summary: 'Verify the password of a user',
      description:
        "Check that the user's password matches the supplied input.\nUseful for custom auth flows and re-verification.",
      successDescription: 'The provided password was correct.',
    })
    .input(
      v.object({
        user_id: v.string(),
        password: v.pipe(v.string(), v.description('The user password to verify')),
        honor_lockout: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.strictObject({ verified: v.boolean() }))),
  postUsersUserIdVerifyTotp: oc
    .route({
      method: 'POST',
      path: '/users/{user_id}/verify_totp',
      tags: ['Users'],
      summary: 'Verify a TOTP or backup code for a user',
      description:
        'Verify that the provided TOTP or backup code is valid for the user.\nVerifying a backup code will result it in being consumed (i.e. it will\nbecome invalid).\nUseful for custom auth flows and re-verification.',
      successDescription: 'The provided TOTP or backup code was correct.',
    })
    .input(
      v.object({
        user_id: v.string(),
        code: v.pipe(v.string(), v.description('The TOTP or backup code to verify')),
        honor_lockout: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.strictObject({ verified: v.boolean(), code_type: v.picklist(['totp', 'backup_code']) }),
      ),
    ),
  deleteUsersUserIdMfa: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/mfa',
      tags: ['Users'],
      summary: "Disable a user's MFA methods",
      description:
        "Disable all of a user's MFA methods (e.g. OTP sent via SMS, TOTP on their authenticator app) at once.",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(v.partial(v.strictObject({ user_id: v.string() }))),
  deleteUsersUserIdBackupCode: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/backup_code',
      tags: ['Users'],
      summary: "Disable all user's Backup codes",
      description: "Disable all of a user's backup codes.",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(v.partial(v.strictObject({ user_id: v.string() }))),
  deleteUsersUserIdPasskeysPasskeyIdentificationId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/passkeys/{passkey_identification_id}',
      tags: ['Users'],
      summary: 'Delete a user passkey',
      description:
        'Delete the passkey identification for a given user. The user is notified through email or SMS unless the passkey registration was never completed.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ user_id: v.string(), passkey_identification_id: v.string() }))
    .output(DeletedObjectSchema),
  getUsersUserIdTrustedDevices: oc
    .route({
      method: 'GET',
      path: '/users/{user_id}/trusted_devices',
      tags: ['Users'],
      summary: "List a user's trusted devices",
      description: 'Returns the active trusted devices enrolled by the user.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string() }))
    .output(
      v.object({
        data: v.array(TrustedDeviceSchema),
        total_count: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Total number of trusted devices'),
        ),
      }),
    ),
  deleteUsersUserIdTrustedDevicesTrustedDeviceId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/trusted_devices/{trusted_device_id}',
      tags: ['Users'],
      summary: "Revoke a user's trusted device",
      description: 'Revokes an active trusted device enrolled by the user.',
      deprecated: true,
      successDescription: 'Success',
    })
    .input(v.object({ user_id: v.string(), trusted_device_id: v.string() }))
    .output(TrustedDeviceSchema),
  deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/web3_wallets/{web3_wallet_identification_id}',
      tags: ['Users'],
      summary: 'Delete a user web3 wallet',
      description: 'Delete the web3 wallet identification for a given user.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ user_id: v.string(), web3_wallet_identification_id: v.string() }))
    .output(DeletedObjectSchema),
  deleteUsersUserIdTotp: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/totp',
      tags: ['Users'],
      summary: "Delete all the user's TOTPs",
      description: "Deletes all of the user's TOTPs.",
      successDescription: 'Successful operation.',
    })
    .input(v.object({ user_id: v.string() }))
    .output(v.partial(v.strictObject({ user_id: v.string() }))),
  deleteUsersUserIdExternalAccountsExternalAccountId: oc
    .route({
      method: 'DELETE',
      path: '/users/{user_id}/external_accounts/{external_account_id}',
      tags: ['Users'],
      summary: 'Delete External Account',
      description: 'Delete an external account by ID.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ user_id: v.string(), external_account_id: v.string() }))
    .output(DeletedObjectSchema),
  getInvitations: oc
    .route({
      method: 'GET',
      path: '/invitations',
      tags: ['Invitations'],
      summary: 'List all invitations',
      description:
        'Returns non-revoked invitations for your application, sorted by creation date.\nWithout `limit`, `offset` or `paginated=true`, returns at most 500 invitations.',
      successDescription: 'List of invitations',
    })
    .input(
      v.object({
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        query: v.optional(v.string()),
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(InvitationSchema)),
  postInvitations: oc
    .route({
      method: 'POST',
      path: '/invitations',
      tags: ['Invitations'],
      summary: 'Create an invitation',
      description:
        'Creates a new invitation for the given email address and sends the invitation email.\nKeep in mind that you cannot create an invitation if there is already one for the given email address.\nAlso, trying to create an invitation for an email address that already exists in your application will result to an error.',
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        email_address: v.pipe(
          v.string(),
          v.description('The email address the invitation will be sent to'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Optional URL which specifies where to redirect the user once they click the invitation link.\nThis is only required if you have implemented a [custom flow](https://clerk.com/docs/authentication/invitations#custom-flow) and you're not using Clerk Hosted Pages or Clerk Components.",
            ),
          ),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
        ignore_existing: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
            ),
          ),
        ),
        template_slug: v.optional(
          v.pipe(
            v.picklist(['invitation', 'waitlist_invitation']),
            v.description('The slug of the email template to use for the invitation email.'),
          ),
        ),
      }),
    )
    .output(InvitationSchema),
  postInvitationsBulk: oc
    .route({
      method: 'POST',
      path: '/invitations/bulk',
      tags: ['Invitations'],
      summary: 'Create multiple invitations',
      description:
        'Use this API operation to create multiple invitations for the provided email addresses. You can choose to send the\ninvitations as emails by setting the `notify` parameter to `true`. There cannot be an existing invitation for any\nof the email addresses you provide unless you set `ignore_existing` to `true` for specific email addresses. Please\nnote that there must be no existing user for any of the email addresses you provide, and this rule cannot be bypassed.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.',
      successDescription: 'List of invitations',
    })
    .input(
      v.pipe(
        v.array(
          v.strictObject({
            email_address: v.pipe(
              v.string(),
              v.description('The email address the invitation will be sent to'),
            ),
            public_metadata: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  "Metadata that will be attached to the newly created invitation.\nThe value of this property should be a well-formed JSON object.\nOnce the user accepts the invitation and signs up, these metadata will end up in the user's public metadata.",
                ),
              ),
            ),
            redirect_url: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The URL where the user is redirected upon visiting the invitation link, where they can accept the invitation. Required if you have implemented a [custom flow for handling application invitations](/docs/custom-flows/invitations).',
                ),
              ),
            ),
            notify: v.pipe(
              v.optional(v.nullable(v.boolean()), true),
              v.description(
                'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to true.',
              ),
            ),
            ignore_existing: v.pipe(
              v.optional(v.nullable(v.boolean()), false),
              v.description(
                "Whether an invitation should be created if there is already an existing invitation for this email\naddress, or it's claimed by another user.",
              ),
            ),
            expires_in_days: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
                v.description(
                  'The number of days the invitation will be valid for. By default, the invitation expires after 30 days.',
                ),
              ),
            ),
            template_slug: v.pipe(
              v.optional(v.picklist(['invitation', 'waitlist_invitation']), 'invitation'),
              v.description('The slug of the email template to use for the invitation email.'),
            ),
          }),
        ),
        v.minLength(1),
        v.maxLength(10),
      ),
    )
    .output(v.array(InvitationSchema)),
  deleteInvitationsInvitationId: oc
    .route({
      method: 'DELETE',
      path: '/invitations/{invitation_id}',
      tags: ['Invitations'],
      summary: 'Delete an invitation',
      description:
        'Permanently deletes the given invitation and the copies of the invitation email Clerk stored for its recipient.\nUnlike revoking, deleting removes the invitation record itself, which helps honor a data erasure request from someone who was invited but never signed up.\nOther records that contain the same email address, such as users or organization invitations, are not affected.\nInvitations of any status can be deleted.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ invitation_id: v.string() }))
    .output(DeletedObjectSchema),
  postInvitationsInvitationIdRevoke: oc
    .route({
      method: 'POST',
      path: '/invitations/{invitation_id}/revoke',
      tags: ['Invitations'],
      summary: 'Revokes an invitation',
      description:
        "Revokes the given invitation.\nRevoking an invitation will prevent the user from using the invitation link that was sent to them.\nHowever, it doesn't prevent the user from signing up if they follow the sign up flow.\nOnly active (i.e. non-revoked) invitations can be revoked.",
      successDescription: 'Success',
    })
    .input(v.object({ invitation_id: v.string() }))
    .output(
      v.intersect([
        InvitationSchema,
        v.partial(
          v.object({
            revoked: v.pipe(v.literal(true), v.metadata({ examples: [true] })),
            status: v.pipe(v.literal('revoked'), v.metadata({ examples: ['revoked'] })),
          }),
        ),
      ]),
    ),
  getOrganizationInvitations: oc
    .route({
      method: 'GET',
      path: '/organization_invitations',
      tags: ['Organization Invitations'],
      summary: 'Get a list of organization invitations for the current instance',
      description:
        "This request returns the list of organization invitations for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nYou can change the order by providing the 'order' query parameter, that accepts multiple values.\nYou can filter by the invited user email address providing the `query` query parameter.\nThe organization invitations are ordered by descending creation date by default.",
      successDescription: 'A list of organization invitations with public organization data',
    })
    .input(
      v.object({
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        query: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema),
  getAllowlistIdentifiers: oc
    .route({
      method: 'GET',
      path: '/allowlist_identifiers',
      tags: ['Allow-list / Block-list'],
      summary: 'List all identifiers on the allow-list',
      description: 'Get a list of all identifiers allowed to sign up to an instance',
      successDescription: 'Success',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(AllowlistIdentifierSchema)),
  postAllowlistIdentifiers: oc
    .route({
      method: 'POST',
      path: '/allowlist_identifiers',
      tags: ['Allow-list / Block-list'],
      summary: 'Add identifier to the allow-list',
      description: 'Create an identifier allowed to sign up to an instance',
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the allow-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
        notify: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'This flag denotes whether the given identifier will receive an invitation to join the application.\nNote that this only works for email address and phone number identifiers.',
          ),
        ),
      }),
    )
    .output(AllowlistIdentifierSchema),
  deleteAllowlistIdentifiersIdentifierId: oc
    .route({
      method: 'DELETE',
      path: '/allowlist_identifiers/{identifier_id}',
      tags: ['Allow-list / Block-list'],
      summary: 'Delete identifier from allow-list',
      description: 'Delete an identifier from the instance allow-list',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ identifier_id: v.string() }))
    .output(DeletedObjectSchema),
  getBlocklistIdentifiers: oc
    .route({
      method: 'GET',
      path: '/blocklist_identifiers',
      tags: ['Allow-list / Block-list'],
      summary: 'List all identifiers on the block-list',
      description: 'Get a list of all identifiers which are not allowed to access an instance',
      successDescription: 'Success',
    })
    .output(BlocklistIdentifiersSchema),
  postBlocklistIdentifiers: oc
    .route({
      method: 'POST',
      path: '/blocklist_identifiers',
      tags: ['Allow-list / Block-list'],
      summary: 'Add identifier to the block-list',
      description: 'Create an identifier that is blocked from accessing an instance',
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        identifier: v.pipe(
          v.string(),
          v.description(
            'The identifier to be added in the block-list.\nThis can be an email address, a phone number, or a web3 wallet.',
          ),
        ),
      }),
    )
    .output(BlocklistIdentifierSchema),
  deleteBlocklistIdentifiersIdentifierId: oc
    .route({
      method: 'DELETE',
      path: '/blocklist_identifiers/{identifier_id}',
      tags: ['Allow-list / Block-list'],
      summary: 'Delete identifier from block-list',
      description: 'Delete an identifier from the instance block-list',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ identifier_id: v.string() }))
    .output(DeletedObjectSchema),
  patchBetaFeaturesInstanceSettings: oc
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
    ),
  putBetaFeaturesDomain: oc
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
    ),
  postActorTokens: oc
    .route({
      method: 'POST',
      path: '/actor_tokens',
      tags: ['Actor Tokens'],
      summary: 'Create actor token',
      description:
        'Create an actor token that can be used to impersonate the given user.\nThe `actor` parameter needs to include at least a "sub" key whose value is the ID of the actor (impersonating) user.',
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        user_id: v.pipe(v.string(), v.description('The ID of the user being impersonated.')),
        actor: v.pipe(
          v.looseObject({
            sub: v.pipe(v.string(), v.description('The ID of the actor.')),
            type: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Optional actor type. The value `agent` is reserved for agent task sessions and is rejected.',
                ),
              ),
            ),
          }),
          v.description(
            'The actor payload. It needs to include a sub property which should contain the ID of the actor.\nThis whole payload will be also included in the JWT session token.',
          ),
          v.metadata({ examples: [{ sub: 'user_2OEpKhcCN1Lat9NQ0G6puh7q5Rb' }] }),
        ),
        expires_in_seconds: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 3600),
          v.description(
            'Optional parameter to specify the life duration of the actor token in seconds.\nBy default, the duration is 1 hour.',
          ),
        ),
        session_max_duration_in_seconds: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1800),
          v.description(
            'The maximum duration that the session which will be created by the generated actor token should last.\nBy default, the duration of a session created via an actor token, lasts 30 minutes.',
          ),
        ),
      }),
    )
    .output(ActorTokenSchema),
  postActorTokensActorTokenIdRevoke: oc
    .route({
      method: 'POST',
      path: '/actor_tokens/{actor_token_id}/revoke',
      tags: ['Actor Tokens'],
      summary: 'Revoke actor token',
      description: 'Revokes a pending actor token.',
      successDescription: 'Success',
    })
    .input(v.object({ actor_token_id: v.string() }))
    .output(ActorTokenSchema),
  getDomains: oc
    .route({
      method: 'GET',
      path: '/domains',
      tags: ['Domains'],
      summary: 'List all instance domains',
      description:
        'Use this endpoint to get a list of all domains for an instance.\nThe response will contain the primary domain for the instance and any satellite domains. Each domain in the response contains information about the URLs where Clerk operates and the required CNAME targets.',
      successDescription: 'A list of domains',
    })
    .output(DomainsSchema),
  postDomains: oc
    .route({
      method: 'POST',
      path: '/domains',
      tags: ['Domains'],
      summary: 'Add a domain',
      description:
        "Add a new domain for your instance.\nUseful in the case of multi-domain instances, allows adding satellite domains to an instance.\nThe new domain must have a `name`. The domain name can contain the port for development instances, like `localhost:3000`.\nSet `is_satellite` to `true` to add a satellite domain.\nTo migrate a production instance from an active provider domain to its first custom primary domain,\nset `is_satellite` to `false`. The custom domain becomes active and the provider domain stays attached.\nAdditional custom primary domains are not supported.\nIf you're planning to configure the new satellite domain to run behind a proxy, pass the `proxy_url` parameter accordingly.\nAdding a custom primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      successDescription: 'A domain',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The new domain name. Can contain the port for development instances.'),
        ),
        is_satellite: v.pipe(
          v.boolean(),
          v.description(
            'Marks the new domain as satellite. Set to `false` only when migrating a production instance from an active provider domain to a custom domain.',
          ),
        ),
        proxy_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. Applicable only to production instances.',
            ),
          ),
        ),
      }),
    )
    .output(DomainSchema),
  deleteDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Delete a domain',
      description:
        "Deletes a domain for the instance.\nThe instance's active domain cannot be deleted.\nDeleting a non-satellite domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      successDescription: 'Deleted Object',
    })
    .input(v.object({ domain_id: v.string() }))
    .output(DeletedObjectSchema),
  patchDomainsDomainId: oc
    .route({
      method: 'PATCH',
      path: '/domains/{domain_id}',
      tags: ['Domains'],
      summary: 'Update a domain',
      description:
        "The `proxy_url` can be updated only for production instances.\nUpdate one of the instance's domains. Both primary and satellite domains can be updated.\nIf you choose to use Clerk via proxy, use this endpoint to specify the `proxy_url`.\nWhenever you decide you'd rather switch to DNS setup for Clerk, simply set `proxy_url`\nto `null` for the domain. When you update a production instance's primary domain name,\nyou have to make sure that you've completed all the necessary setup steps for DNS and\nemails to work. Expect downtime otherwise. Updating a primary domain's name will also\nupdate the instance's home origin, affecting the default application paths.\nUpdating the `name` or `is_secondary` of a primary domain returns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      successDescription: 'A domain',
    })
    .input(
      v.object({
        domain_id: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new domain name. For development instances, can contain the port,\ni.e `myhostname:3000`. For production instances, must be a valid FQDN,\ni.e `mysite.com`. Cannot contain protocol scheme.',
            ),
          ),
        ),
        proxy_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The full URL of the proxy that will forward requests to Clerk's Frontend API.\nCan only be updated for production instances.",
            ),
          ),
        ),
        is_secondary: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
            ),
          ),
        ),
      }),
    )
    .output(DomainSchema),
  getInstance: oc
    .route({
      method: 'GET',
      path: '/instance',
      tags: ['Instance Settings'],
      summary: 'Fetch the current instance',
      description: 'Fetches the current instance',
      successDescription: 'Success',
    })
    .output(InstanceSchema),
  patchInstance: oc
    .route({
      method: 'PATCH',
      path: '/instance',
      tags: ['Instance Settings'],
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      successStatus: 204,
      successDescription: 'Accepted',
    })
    .input(
      v.partial(
        v.strictObject({
          test_mode: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
            ),
          ),
          hibp: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the instance should be using the HIBP service to check passwords for breaches',
            ),
          ),
          support_email: v.nullable(v.string()),
          clerk_js_version: v.nullable(v.string()),
          development_origin: v.nullable(v.string()),
          allowed_origins: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "For browser-like stacks such as browser extensions, Electron, or Capacitor.js (not officially supported), the instance allowed origins need to be updated with the request origin value. For Chrome extensions popup, background, or service worker pages, the origin is chrome-extension://extension_uuid. For Electron apps using `@clerk/electron`, the origins are the custom renderer scheme registered with `createClerkBridge()`, for example `my-app://renderer`, and, during development, the renderer's dev server origin, for example `http://localhost:5173`. For Capacitor, the origin is capacitor://localhost.\nSend an empty array to remove all allowed origins. A null value leaves the current list unchanged.",
            ),
          ),
          allowed_subdomains: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "Subdomains of the instance's own domains that may originate requests while `subdomain_allowlist_enabled` is true. Each entry is either an exact host (`app.example.com`) or a wildcard anchored on a host beneath one of the instance's domains (`*.preview.example.com`), which covers every host under that anchor but not the anchor itself.\nEntries are stored folded to lower case with any trailing dot removed, the form the origin check compares against, so entries differing only in those respects are one entry. Entries already stored are not validated again, so a list read back from the instance can always be written again unchanged. Send an empty array to remove all entries. A null value leaves the current list unchanged. Production instances only.",
            ),
          ),
          subdomain_allowlist_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only.",
            ),
          ),
          cookieless_dev: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the instance should operate in cookieless development mode (i.e. without third-party cookies).\nDeprecated: Please use `url_based_session_syncing` instead.',
            ),
            v.metadata({ deprecated: true }),
          ),
          url_based_session_syncing: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the instance should use URL-based session syncing in development mode (i.e. without third-party cookies).',
            ),
          ),
          preferred_sign_in_strategy_when_password_required: v.pipe(
            v.nullable(v.picklist(['password', 'otp', ''])),
            v.description(
              'When password is required at the instance level, sets the preferred sign-in strategy surfaced to Clerk components. Has no effect when password is not required. Defaults to `password`. Set to an empty string to clear the override.',
            ),
          ),
        }),
      ),
    ),
  patchInstanceRestrictions: oc
    .route({
      method: 'PATCH',
      path: '/instance/restrictions',
      tags: ['Instance Settings'],
      summary: 'Update instance restrictions',
      description: 'Updates the restriction settings of an instance',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          allowlist: v.nullable(v.boolean()),
          blocklist: v.nullable(v.boolean()),
          allowlist_blocklist_disabled_on_sign_in: v.nullable(v.boolean()),
          block_email_subaddresses: v.nullable(v.boolean()),
          block_disposable_email_domains: v.nullable(v.boolean()),
        }),
      ),
    )
    .output(InstanceRestrictionsSchema),
  getInstanceProtect: oc
    .route({
      method: 'GET',
      path: '/instance/protect',
      tags: ['Instance Settings'],
      summary: 'Get instance protect settings',
      successDescription: 'Success',
    })
    .output(InstanceProtectSchema),
  patchInstanceProtect: oc
    .route({
      method: 'PATCH',
      path: '/instance/protect',
      tags: ['Instance Settings'],
      summary: 'Update instance protect settings',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          rules_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Set true to enforce Protect rules on this instance. Set false to stop enforcing and return the instance to its default posture, where traffic is still evaluated in shadow but nothing is blocked. This does not remove the instance from Protect.',
            ),
          ),
        }),
      ),
    )
    .output(InstanceProtectSchema),
  getInstanceCommunication: oc
    .route({
      method: 'GET',
      path: '/instance/communication',
      tags: ['Instance Settings'],
      summary: 'Get instance communication settings',
      description:
        'Retrieves the per-instance SMS communication settings, including the SMS country blocklist.',
      successDescription: 'Success',
    })
    .output(InstanceCommunicationSchema),
  patchInstanceCommunication: oc
    .route({
      method: 'PATCH',
      path: '/instance/communication',
      tags: ['Instance Settings'],
      summary: 'Update instance communication settings',
      description:
        "Replaces the SMS country blocklist for this instance. Pass the full set of ISO 3166-1\nalpha-2 country codes that should be blocked; codes that aren't recognized as SMS-tier\ncountries are silently dropped from the persisted list. Omitting `blocked_country_codes`\nis a no-op.\n",
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          blocked_country_codes: v.pipe(
            v.nullable(
              v.pipe(
                v.array(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/))),
                v.maxLength(250),
                v.check((input) => new Set(input).size === input.length),
              ),
            ),
            v.description(
              'ISO 3166-1 alpha-2 country codes to block for SMS delivery. Whole-list replacement. Codes must be uppercase, 2-letter, and unique within the array.',
            ),
          ),
        }),
      ),
    )
    .output(InstanceCommunicationSchema),
  getInstanceOauthApplicationSettings: oc
    .route({
      method: 'GET',
      path: '/instance/oauth_application_settings',
      tags: ['Instance Settings'],
      summary: 'Get OAuth application settings',
      description:
        'Retrieves the settings for OAuth applications for the instance (dynamic client registration, JWT access tokens, etc.).',
      successDescription: 'Success',
    })
    .output(OAuthApplicationSettingsSchema),
  patchInstanceOauthApplicationSettings: oc
    .route({
      method: 'PATCH',
      path: '/instance/oauth_application_settings',
      tags: ['Instance Settings'],
      summary: 'Update OAuth application settings',
      description: 'Updates the OAuth application settings for the instance.',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          dynamic_oauth_client_registration: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
            ),
          ),
          dynamic_client_allowed_scopes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
            ),
          ),
          default_scopes: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Accepts built-in keys and current custom catalog keys. `advertised` does not affect eligibility. Duplicate keys, unknown keys, and `offline_access` are rejected. An empty array or null resets to Clerk-provided defaults.\n',
            ),
          ),
          oauth_jwt_access_tokens: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
            ),
          ),
          aud_claim_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
            ),
          ),
          aud_claim_refresh_backfill_enabled: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
            ),
          ),
          pkce_required: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
            ),
          ),
          revoke_oauth_grants_on_session_end: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
            ),
          ),
          client_id_metadata_documents_advertised: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
            ),
          ),
          client_id_metadata_documents_only_allow_pre_registered_clients: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
            ),
          ),
          client_id_metadata_documents_block_implicitly_allowed_clients: v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
            ),
          ),
        }),
      ),
    )
    .output(OAuthApplicationSettingsSchema),
  postInstanceChangeDomain: oc
    .route({
      method: 'POST',
      path: '/instance/change_domain',
      tags: ['Beta Features'],
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      successStatus: 202,
      successDescription: 'Accepted',
    })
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
            v.description(
              'Whether this is a domain for a secondary app, meaning that any subdomain provided is significant and\nwill be stored as part of the domain. This is useful for supporting multiple apps (one primary and\nmultiple secondaries) on the same root domain (eTLD+1).',
            ),
          ),
        }),
      ),
    ),
  getInstanceOrganizationSettings: oc
    .route({
      method: 'GET',
      path: '/instance/organization_settings',
      tags: ['Instance Settings'],
      summary: 'Get instance organization settings',
      description: 'Retrieves the organization settings of the instance',
      successDescription: 'Success',
    })
    .output(OrganizationSettingsSchema),
  patchInstanceOrganizationSettings: oc
    .route({
      method: 'PATCH',
      path: '/instance/organization_settings',
      tags: ['Instance Settings'],
      summary: 'Update instance organization settings',
      description: 'Updates the organization settings of the instance',
      successDescription: 'Success',
    })
    .input(
      v.partial(
        v.strictObject({
          enabled: v.nullable(v.boolean()),
          max_allowed_memberships: v.nullable(v.pipe(v.number(), v.integer())),
          admin_delete_enabled: v.nullable(v.boolean()),
          domains_enabled: v.nullable(v.boolean()),
          slug_disabled: v.nullable(v.boolean()),
          domains_enrollment_modes: v.pipe(
            v.array(v.string()),
            v.description(
              "Specify which enrollment modes to enable for your Organization Domains.\nSupported modes are 'automatic_invitation' & 'automatic_suggestion'.",
            ),
          ),
          creator_role_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specify what the default organization role is for an organization creator.',
            ),
          ),
          domains_default_role_id: v.pipe(
            v.nullable(v.string()),
            v.description(
              'Specify what the default organization role is for the organization domains.',
            ),
          ),
        }),
      ),
    )
    .output(OrganizationSettingsSchema),
  postWebhooksSvix: oc
    .route({
      method: 'POST',
      path: '/webhooks/svix',
      tags: ['Webhooks'],
      summary: 'Create a Svix app',
      description: 'Create a Svix app and associate it with the current instance',
      successDescription:
        'Response that contains a temporary Svix URL to access management dashboard',
    })
    .output(SvixURLSchema),
  deleteWebhooksSvix: oc.route({
    method: 'DELETE',
    path: '/webhooks/svix',
    tags: ['Webhooks'],
    summary: 'Delete a Svix app',
    description: 'Delete a Svix app and disassociate it from the current instance',
    successStatus: 204,
    successDescription: 'Svix app was successfully deleted',
  }),
  postWebhooksSvixUrl: oc
    .route({
      method: 'POST',
      path: '/webhooks/svix_url',
      tags: ['Webhooks'],
      summary: 'Create a Svix Dashboard URL',
      description:
        "Generate a new URL for accessing the Svix's management dashboard for that particular instance",
      successDescription:
        'Response that contains a temporary Svix URL to access management dashboard',
    })
    .output(SvixURLSchema),
  getJwtTemplates: oc
    .route({
      method: 'GET',
      path: '/jwt_templates',
      tags: ['JWT Templates'],
      summary: 'List all templates',
      successDescription: 'List of JWT templates',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(JWTTemplateSchema)),
  postJwtTemplates: oc
    .route({
      method: 'POST',
      path: '/jwt_templates',
      tags: ['JWT Templates'],
      summary: 'Create a JWT template',
      description: 'Create a new JWT template',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
      }),
    )
    .output(JWTTemplateSchema),
  getJwtTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/jwt_templates/{template_id}',
      tags: ['JWT Templates'],
      summary: 'Retrieve a template',
      description: 'Retrieve the details of a given JWT template',
      successDescription: 'Success',
    })
    .input(v.object({ template_id: v.string() }))
    .output(JWTTemplateSchema),
  deleteJwtTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/jwt_templates/{template_id}',
      tags: ['JWT Templates'],
      summary: 'Delete a Template',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ template_id: v.string() }))
    .output(DeletedObjectSchema),
  patchJwtTemplatesTemplateId: oc
    .route({
      method: 'PATCH',
      path: '/jwt_templates/{template_id}',
      tags: ['JWT Templates'],
      summary: 'Update a JWT template',
      description: 'Updates an existing JWT template',
      successDescription: 'Success',
    })
    .input(
      v.object({
        template_id: v.string(),
        name: v.pipe(v.string(), v.description('JWT template name')),
        claims: v.pipe(v.object({}), v.description('JWT template claims in JSON format')),
        lifetime: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
            v.description('JWT lifetime'),
          ),
        ),
        allowed_clock_skew: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(300))),
            v.description('JWT allowed clock skew'),
          ),
        ),
        custom_signing_key: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether a custom signing key/algorithm is also provided for this template',
            ),
          ),
        ),
        signing_algorithm: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing algorithm to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
        signing_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The custom signing private key to use when minting JWTs. Required if `custom_signing_key` is `true`.',
            ),
          ),
        ),
      }),
    )
    .output(JWTTemplateSchema),
  getMachines: oc
    .route({
      method: 'GET',
      path: '/machines',
      tags: ['Machines'],
      summary: 'Get a list of machines for an instance',
      description:
        'This request returns the list of machines for an instance. The machines are\nordered by descending creation date (i.e. most recent machines will be\nreturned first)',
      successDescription: 'Success',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === '' ? undefined : input)),
            v.string(),
          ),
        ),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
      }),
    )
    .output(
      v.object({
        data: v.array(MachineSchema),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of machines'),
        ),
      }),
    ),
  postMachines: oc
    .route({
      method: 'POST',
      path: '/machines',
      tags: ['Machines'],
      summary: 'Create a machine',
      description: 'Creates a new machine.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the machine'),
        ),
        scoped_machines: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.maxLength(150)),
            v.description(
              'Array of machine IDs that this machine will have access to. Maximum of 150 scopes per machine.',
            ),
          ),
        ),
        default_token_ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)), 3600),
          v.description(
            'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
          ),
        ),
      }),
    )
    .output(
      v.intersect([
        MachineSchema,
        v.object({
          secret_key: v.pipe(
            v.string(),
            v.description('The secret key for the machine, only returned upon creation.'),
            v.metadata({ readOnly: true }),
          ),
        }),
      ]),
    ),
  getMachinesMachineId: oc
    .route({
      method: 'GET',
      path: '/machines/{machine_id}',
      tags: ['Machines'],
      summary: 'Retrieve a machine',
      description: 'Returns the details of a machine.',
      successDescription: 'Success',
    })
    .input(v.object({ machine_id: v.string() }))
    .output(MachineSchema),
  deleteMachinesMachineId: oc
    .route({
      method: 'DELETE',
      path: '/machines/{machine_id}',
      tags: ['Machines'],
      summary: 'Delete a machine',
      description: 'Deletes a machine.',
      successDescription: 'Success',
    })
    .input(v.object({ machine_id: v.string() }))
    .output(
      v.object({
        object: v.pipe(
          v.literal('machine'),
          v.description("String representing the object's type."),
        ),
        id: v.pipe(v.string(), v.description('The ID of the deleted machine')),
        deleted: v.pipe(
          v.literal(true),
          v.description('Whether the machine was successfully deleted'),
        ),
      }),
    ),
  patchMachinesMachineId: oc
    .route({
      method: 'PATCH',
      path: '/machines/{machine_id}',
      tags: ['Machines'],
      summary: 'Update a machine',
      description: 'Updates an existing machine.\nOnly the provided fields will be updated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        machine_id: v.string(),
        name: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the machine'),
          ),
        ),
        default_token_ttl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(315360000)),
            v.description(
              'The default time-to-live (TTL) in seconds for tokens created by this machine. Must be at least 1 second.',
            ),
          ),
        ),
      }),
    )
    .output(MachineSchema),
  getMachinesMachineIdSecretKey: oc
    .route({
      method: 'GET',
      path: '/machines/{machine_id}/secret_key',
      tags: ['Machines'],
      summary: 'Retrieve a machine secret key',
      description: 'Returns the secret key for a machine.',
      successDescription: 'Success',
    })
    .input(v.object({ machine_id: v.string() }))
    .output(
      v.object({
        object: v.pipe(
          v.literal('machine_secret_key'),
          v.description("String representing the object's type."),
        ),
        secret: v.pipe(
          v.string(),
          v.description('The secret key for the machine.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  postMachinesMachineIdSecretKeyRotate: oc
    .route({
      method: 'POST',
      path: '/machines/{machine_id}/secret_key/rotate',
      tags: ['Machines'],
      summary: "Rotate a machine's secret key",
      description:
        "Rotates the machine's secret key.\nWhen the secret key is rotated, make sure to update it in your machine/application.\nThe previous secret key will remain valid for the duration specified by the previous_token_ttl parameter.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        machine_id: v.string(),
        previous_token_ttl: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(28800)),
          v.description(
            'The time in seconds that the previous secret key will remain valid after rotation.\nThis ensures a graceful transition period for updating applications with the new secret key.\nSet to 0 to immediately expire the previous key. Maximum value is 8 hours (28800 seconds).',
          ),
        ),
      }),
    )
    .output(
      v.object({
        object: v.pipe(
          v.literal('machine_secret_key'),
          v.description("String representing the object's type."),
        ),
        secret: v.pipe(
          v.string(),
          v.description('The secret key for the machine.'),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
  postMachinesMachineIdScopes: oc
    .route({
      method: 'POST',
      path: '/machines/{machine_id}/scopes',
      tags: ['Machines'],
      summary: 'Create a machine scope',
      description:
        'Creates a new machine scope, allowing the specified machine to access another machine.\nMaximum of 150 scopes per machine.',
      successDescription: 'Machine scope created successfully for a machine',
    })
    .input(
      v.object({
        machine_id: v.string(),
        to_machine_id: v.pipe(
          v.string(),
          v.description('The ID of the machine that will be scoped to the current machine'),
        ),
      }),
    )
    .output(MachineScopeSchema),
  deleteMachinesMachineIdScopesOtherMachineId: oc
    .route({
      method: 'DELETE',
      path: '/machines/{machine_id}/scopes/{other_machine_id}',
      tags: ['Machines'],
      summary: 'Delete a machine scope',
      description: 'Deletes a machine scope, removing access from one machine to another.',
      successDescription: 'Machine scope deleted successfully for a machine',
    })
    .input(v.object({ machine_id: v.string(), other_machine_id: v.string() }))
    .output(
      v.object({
        object: v.pipe(
          v.literal('machine_scope'),
          v.description("String representing the object's type."),
        ),
        from_machine_id: v.pipe(
          v.string(),
          v.description('The ID of the machine that had access to the target machine'),
        ),
        to_machine_id: v.pipe(
          v.string(),
          v.description('The ID of the machine that was being accessed'),
        ),
        deleted: v.pipe(
          v.literal(true),
          v.description('Whether the machine scope was successfully deleted'),
        ),
      }),
    ),
  getOrganizations: oc
    .route({
      method: 'GET',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'Get a list of organizations for an instance',
      description:
        'This request returns the list of organizations for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organizations are ordered by descending creation date.\nMost recent organizations will be returned first.',
      successDescription: 'A list of organizations',
    })
    .input(
      v.object({
        include_members_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_missing_member_with_elevated_permissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        query: v.optional(v.string()),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationsSchema),
  postOrganizations: oc
    .route({
      method: 'POST',
      path: '/organizations',
      tags: ['Organizations'],
      summary: 'Create an organization',
      description:
        'Creates a new organization with the given name for an instance.\nYou can specify an optional slug for the new organization.\nIf provided, the organization slug can contain only lowercase alphanumeric characters (letters and digits) and the dash "-".\nOrganization slugs must be unique for the instance.\nYou can provide additional metadata for the organization and set any custom attribute you want.\nOrganizations support private and public metadata.\nPrivate metadata can only be accessed from the Backend API.\nPublic metadata can be accessed from the Backend API, and are read-only from the Frontend API.\nThe `created_by` user will see this as their [active organization](https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don\'t explicitly set a different organization as active before then.',
      successDescription: 'An organization',
    })
    .input(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the new organization.\nMay not contain URLs or HTML.\nMax length: 256',
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the User who will become the administrator for the new organization',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, accessible only from the Backend API',
            ),
          ),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, read-only from the Frontend API and fully accessible (read/write) from the Backend API',
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A slug for the new organization.\nCan contain only lowercase alphanumeric characters and the dash "-".\nMust be unique for the instance.\nThis field should only be included when slugs are enabled in the organization settings, refer to our [documentation](https://clerk.com/docs/guides/organizations/overview#organization-slugs).',
            ),
          ),
        ),
        max_allowed_memberships: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        role_set_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  getOrganizationsOrganizationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}',
      tags: ['Organizations'],
      summary: 'Retrieve an organization by ID or slug',
      description:
        'Fetches the organization whose ID or slug matches the provided `id_or_slug` URL query parameter.',
      successDescription: 'An organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        include_members_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        include_missing_member_with_elevated_permissions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  deleteOrganizationsOrganizationId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organization_id}',
      tags: ['Organizations'],
      summary: 'Delete an organization',
      description:
        "Deletes the given organization.\nPlease note that deleting an organization will also delete all memberships and invitations.\nThis is not reversible.\n\nAfter the organization is deleted, any user's active sessions that contain the deleted\norganization will be cleared.",
      successDescription: 'Deleted Object',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(DeletedObjectSchema),
  patchOrganizationsOrganizationId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organization_id}',
      tags: ['Organizations'],
      summary: 'Update an organization',
      description: 'Updates an existing organization',
      successDescription: 'An organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/organizations/{organization_id}`. Use `PATCH /v1/organizations/{organization_id}/metadata` to merge updates into existing metadata, or `PUT /v1/organizations/{organization_id}/metadata` to replace a metadata field entirely.',
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new name of the organization.\nMay not contain URLs or HTML.\nMax length: 256',
            ),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The new slug of the organization, which needs to be unique in the instance',
            ),
          ),
        ),
        max_allowed_memberships: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0))),
            v.description('The maximum number of memberships allowed for this organization'),
          ),
        ),
        admin_delete_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, an admin can delete this organization with the Frontend API.'),
          ),
        ),
        self_serve_sso_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this organization can configure self-serve enterprise SSO.'),
          ),
        ),
        self_serve_directory_sync_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this organization can configure self-serve Directory Sync (SCIM).',
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'A custom date/time denoting _when_ the organization was created, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
            ),
          ),
        ),
        role_set_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) to assign to this organization.',
            ),
          ),
        ),
        reassignment_mappings: v.optional(
          v.pipe(
            v.nullable(ReassignmentMappingsSchema),
            v.description(
              "Maps role keys in the organization's current role set to role keys in the new role set. Only applies when `role_set_key` changes the role set.\nEvery role that a member holds and that the new role set does not include must be mapped, otherwise the request fails with a 422.\nMapping a role that both role sets include moves its members to the destination role.\nMemberships are reassigned asynchronously after the response.",
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  putOrganizationsOrganizationIdMetadata: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organization_id}/metadata',
      tags: ['Organizations'],
      summary: 'Replace metadata for an organization',
      description:
        "Replace an organization's metadata attributes with the provided values.\nUnlike `PATCH /v1/organizations/{organization_id}/metadata` (merge semantics), this\nendpoint replaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are left unchanged.\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you explicitly\nintend to overwrite a metadata field wholesale.",
      successDescription: 'An organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  patchOrganizationsOrganizationIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organization_id}/metadata',
      tags: ['Organizations'],
      summary: 'Merge and update metadata for an organization',
      description:
        'Update organization metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge.\nDeep meaning that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.',
      successDescription: 'An organization',
    })
    .input(
      v.object({
        organization_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationSchema),
  putOrganizationsOrganizationIdLogo: oc
    .route({
      method: 'PUT',
      path: '/organizations/{organization_id}/logo',
      tags: ['Organizations'],
      summary: 'Upload a logo for the organization',
      description:
        "Set or replace an organization's logo, by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.",
      successDescription: 'An organization with a logo URL.',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationWithLogoSchema),
  deleteOrganizationsOrganizationIdLogo: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organization_id}/logo',
      tags: ['Organizations'],
      summary: "Delete the organization's logo.",
      description: "Delete the organization's logo.",
      successDescription: 'An organization',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationSchema),
  getOrganizationsOrganizationIdBillingSubscription: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/billing/subscription',
      tags: ['Organizations', 'Billing'],
      summary: "Retrieve an organization's billing subscription",
      description:
        'Retrieves the billing subscription for the specified organization.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the organization is subscribed to.',
      successDescription: 'A commerce subscription.',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(CommerceSubscriptionSchema),
  getOrganizationsOrganizationIdBillingCredits: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/billing/credits',
      tags: ['Organizations', 'Billing'],
      summary: "Retrieve an organization's credit balance",
      description:
        'Retrieves the current credit balance for the specified organization.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges.',
      successDescription: "A payer's credit balance.",
    })
    .input(v.object({ organization_id: v.string() }))
    .output(CommerceCreditBalanceResponseSchema),
  postOrganizationsOrganizationIdBillingCredits: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/billing/credits',
      tags: ['Organizations', 'Billing'],
      summary: "Adjust an organization's credit balance",
      description:
        'Increases or decreases the credit balance for the specified organization.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      successDescription: 'A credit ledger entry.',
    })
    .input(
      v.object({
        organization_id: v.string(),
        amount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The credit amount in cents. Must be greater than zero.'),
        ),
        action: v.pipe(
          v.picklist(['increase', 'decrease']),
          v.description('Whether to increase or decrease the credit balance.'),
        ),
        currency: v.optional(
          v.pipe(
            v.string(),
            v.description('The currency code (e.g. "USD"). Defaults to USD if not provided.'),
          ),
        ),
        idempotency_key: v.pipe(
          v.string(),
          v.description(
            'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
          ),
        ),
        note: v.optional(
          v.pipe(v.string(), v.description('An optional note to attach to the ledger entry.')),
        ),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema),
  getOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/invitations',
      tags: ['Organization Invitations'],
      summary: 'Get a list of organization invitations',
      description:
        "This request returns the list of organization invitations.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nYou can filter them by providing the 'status' query parameter, that accepts multiple values.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.",
      successDescription: 'A list of organization invitations',
    })
    .input(
      v.object({
        organization_id: v.string(),
        status: v.optional(v.picklist(['pending', 'accepted', 'revoked', 'expired'])),
        email_address: v.optional(v.string()),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationsSchema),
  postOrganizationsOrganizationIdInvitations: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/invitations',
      tags: ['Organization Invitations'],
      summary: 'Create and send an organization invitation',
      description:
        'Creates a new organization invitation and sends an email to the provided `email_address` with a link to accept the invitation and join the organization.\nYou can specify the `role` for the invited organization member.\n\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\n\nThe request body supports passing an optional `redirect_url` parameter.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the URL provided.\nUse this parameter to implement a custom invitation acceptance flow.\n\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter.\nThat user must be a member with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\n\nYou can optionally provide public and private metadata for the organization invitation.\nThe public metadata are visible by both the Frontend and the Backend whereas the private ones only by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      successDescription: 'An organization invitation',
    })
    .input(
      v.object({
        organization_id: v.string(),
        email_address: v.pipe(
          v.string(),
          v.description(
            'The email address of the new member that is going to be invited to the organization',
          ),
        ),
        inviter_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that invites the new member to the organization.\nMust be an administrator in the organization.',
            ),
          ),
        ),
        role: v.pipe(v.string(), v.description('The role of the new member in the organization')),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, read-only from the Frontend API and fully accessible (read/write) from the Backend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization invitation, fully accessible (read/write) from the Backend API but not visible from the Frontend API.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
            ),
          ),
        ),
        redirect_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Optional URL that the invitee will be redirected to once they accept the invitation by clicking the join link in the invitation email.',
            ),
          ),
        ),
        expires_in_days: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365))),
            v.description(
              'The number of days the invitation will be valid for. By default, the invitation has a 30 days expire.',
            ),
          ),
        ),
        notify: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), true),
            v.description(
              'Optional flag which denotes whether an email invitation should be sent to the given email address.\nDefaults to `true`.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema),
  postOrganizationsOrganizationIdInvitationsBulk: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/invitations/bulk',
      tags: ['Organization Invitations'],
      summary: 'Bulk create and send organization invitations',
      description:
        'Creates new organization invitations in bulk and sends out emails to the provided email addresses with a link to accept the invitation and join the organization.\n\nThis endpoint is limited to a maximum of 10 invitations per API call. If you need to send more invitations, please make multiple requests.\n\nYou can specify a different `role` for each invited organization member.\nNew organization invitations get a "pending" status until they are revoked by an organization administrator or accepted by the invitee.\nThe request body supports passing an optional `redirect_url` parameter for each invitation.\nWhen the invited user clicks the link to accept the invitation, they will be redirected to the provided URL.\nUse this parameter to implement a custom invitation acceptance flow.\nYou can specify the ID of the user that will send the invitation with the `inviter_user_id` parameter. Each invitation\ncan have a different inviter user.\nInviter users must be members with administrator privileges in the organization.\nOnly "admin" members can create organization invitations.\nYou can optionally provide public and private metadata for each organization invitation. The public metadata are visible\nby both the Frontend and the Backend, whereas the private metadata are only visible by the Backend.\nWhen the organization invitation is accepted, the metadata will be transferred to the newly created organization membership.',
      successDescription: 'A list of organization invitations',
    })
    .input(v.object({ organization_id: v.string() }))
    .output(OrganizationInvitationsSchema),
  getOrganizationsOrganizationIdInvitationsPending: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/invitations/pending',
      tags: ['Organization Invitations'],
      summary: 'Get a list of pending organization invitations',
      description:
        'This request returns the list of organization invitations with "pending" status.\nThese are the organization invitations that can still be used to join the organization, but have not been accepted by the invited user yet.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization invitations are ordered by descending creation date.\nMost recent invitations will be returned first.\nAny invitations created as a result of an Organization Domain are not included in the results.',
      deprecated: true,
      successDescription: 'A list of organization invitations',
    })
    .input(
      v.object({
        organization_id: v.string(),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationsSchema),
  getOrganizationsOrganizationIdInvitationsInvitationId: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/invitations/{invitation_id}',
      tags: ['Organization Invitations'],
      summary: 'Retrieve an organization invitation by ID',
      description: 'Use this request to get an existing organization invitation by ID.',
      successDescription: 'An organization invitation',
    })
    .input(v.object({ organization_id: v.string(), invitation_id: v.string() }))
    .output(OrganizationInvitationSchema),
  postOrganizationsOrganizationIdInvitationsInvitationIdRevoke: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/invitations/{invitation_id}/revoke',
      tags: ['Organization Invitations'],
      summary: 'Revoke a pending organization invitation',
      description:
        'Use this request to revoke a previously issued organization invitation.\nRevoking an organization invitation makes it invalid; the invited user will no longer be able to join the organization with the revoked invitation.\nOnly organization invitations with "pending" status can be revoked.\nThe request accepts the `requesting_user_id` parameter to specify the user which revokes the invitation.\nOnly users with "admin" role can revoke invitations.',
      successDescription: 'An organization invitation',
    })
    .input(
      v.object({
        organization_id: v.string(),
        invitation_id: v.string(),
        requesting_user_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the user that revokes the invitation.\nMust be an administrator in the organization.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationInvitationSchema),
  getOrganizationRoles: oc
    .route({
      method: 'GET',
      path: '/organization_roles',
      tags: ['Organization Roles'],
      summary: 'Get a list of organization roles',
      description:
        'This request returns the list of organization roles for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe organization roles are ordered by descending creation date.\nMost recent roles will be returned first.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(RolesSchema),
  postOrganizationRoles: oc
    .route({
      method: 'POST',
      path: '/organization_roles',
      tags: ['Organization Roles'],
      summary: 'Create an organization role',
      description:
        "Creates a new organization role with the given name and permissions for an instance.\nThe key must be unique for the instance and start with the 'org:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou can optionally provide a description for the role and specify whether it should be included in the initial role set.\nOrganization roles support permissions that can be assigned to control access within the organization.",
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        name: v.pipe(v.string(), v.description('The name of the new organization role')),
        key: v.pipe(
          v.string(),
          v.description(
            "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('Array of permission IDs to assign to the role'),
          ),
        ),
        include_in_initial_role_set: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether this role should be included in the initial role set'),
          ),
        ),
      }),
    )
    .output(RoleSchema),
  getOrganizationRolesOrganizationRoleId: oc
    .route({
      method: 'GET',
      path: '/organization_roles/{organization_role_id}',
      tags: ['Organization Roles'],
      summary: 'Retrieve an organization role',
      description: 'Use this request to retrieve an existing organization role by its ID.',
      successDescription: 'Success',
    })
    .input(v.object({ organization_role_id: v.string() }))
    .output(RoleSchema),
  deleteOrganizationRolesOrganizationRoleId: oc
    .route({
      method: 'DELETE',
      path: '/organization_roles/{organization_role_id}',
      tags: ['Organization Roles'],
      summary: 'Delete an organization role',
      description:
        'Deletes the organization role.\nThe role cannot be deleted if it is currently used as the default creator role, domain default role, assigned to any members, or exists in any invitations.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ organization_role_id: v.string() }))
    .output(DeletedObjectSchema),
  patchOrganizationRolesOrganizationRoleId: oc
    .route({
      method: 'PATCH',
      path: '/organization_roles/{organization_role_id}',
      tags: ['Organization Roles'],
      summary: 'Update an organization role',
      description:
        'Updates an existing organization role.\nYou can update the name, key, description, and permissions of the role.\nAll parameters are optional - you can update only the fields you want to change.\nIf the role is used as a creator role or domain default role, updating the key will cascade the update to the organization settings.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        organization_role_id: v.string(),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The new name for the organization role')),
        ),
        key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "A unique key for the organization role. Must start with 'org:' and contain only lowercase alphanumeric characters and underscores.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role')),
        ),
        permissions: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Array of permission IDs to assign to the role. If provided, this will replace the existing permissions.',
            ),
          ),
        ),
      }),
    )
    .output(RoleSchema),
  postOrganizationRolesOrganizationRoleIdPermissionsPermissionId: oc
    .route({
      method: 'POST',
      path: '/organization_roles/{organization_role_id}/permissions/{permission_id}',
      tags: ['Organization Roles'],
      summary: 'Assign a permission to an organization role',
      description: 'Assigns a permission to an organization role',
      successDescription: 'Success',
    })
    .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
    .output(RoleSchema),
  deleteOrganizationRolesOrganizationRoleIdPermissionsPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/organization_roles/{organization_role_id}/permissions/{permission_id}',
      tags: ['Organization Roles'],
      summary: 'Remove a permission from an organization role',
      description: 'Removes a permission from an organization role',
      successDescription: 'Success',
    })
    .input(v.object({ organization_role_id: v.string(), permission_id: v.string() }))
    .output(RoleSchema),
  getOrganizationsOrganizationIdMemberships: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/memberships',
      tags: ['Organization Memberships'],
      summary: 'Get a list of all members of an organization',
      description: 'Retrieves all user memberships for the given organization',
      successDescription: 'A list of organization memberships',
    })
    .input(
      v.object({
        organization_id: v.string(),
        order_by: v.optional(v.string()),
        user_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        email_address: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        username: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        web3_wallet: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        query: v.optional(v.string()),
        email_address_query: v.optional(v.string()),
        phone_number_query: v.optional(v.string()),
        username_query: v.optional(v.string()),
        name_query: v.optional(v.string()),
        last_active_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        last_active_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipsSchema),
  postOrganizationsOrganizationIdMemberships: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/memberships',
      tags: ['Organization Memberships'],
      summary: 'Create a new organization membership',
      description:
        "Adds a user as a member to the given organization.\nOnly users in the same instance as the organization can be added as members.\n\nThis organization will be the user's [active organization] (https://clerk.com/docs/organizations/overview#active-organization)\nthe next time they create a session, presuming they don't explicitly set a\ndifferent organization as active before then.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the user that will be added as a member in the organization.\nThe user needs to exist in the same instance as the organization and must not be a member of the given organization already.',
          ),
        ),
        role: v.pipe(
          v.string(),
          v.description('The role that the new member will have in the organization.'),
        ),
        public_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipSchema),
  deleteOrganizationsOrganizationIdMembershipsUserId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organization_id}/memberships/{user_id}',
      tags: ['Organization Memberships'],
      summary: 'Remove a member from an organization',
      description: 'Removes the given membership from the organization',
      successDescription: 'Success',
    })
    .input(v.object({ organization_id: v.string(), user_id: v.string() }))
    .output(OrganizationMembershipSchema),
  patchOrganizationsOrganizationIdMembershipsUserId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organization_id}/memberships/{user_id}',
      tags: ['Organization Memberships'],
      summary: 'Update an organization membership',
      description: 'Updates the properties of an existing organization membership',
      successDescription: 'Success',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        role: v.pipe(v.string(), v.description('The new role of the given membership.')),
      }),
    )
    .output(OrganizationMembershipSchema),
  patchOrganizationsOrganizationIdMembershipsUserIdMetadata: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organization_id}/memberships/{user_id}/metadata',
      tags: ['Organization Memberships'],
      summary: 'Merge and update organization membership metadata',
      description:
        "Update an organization membership's metadata attributes by merging existing values with the provided parameters.\nMetadata values will be updated via a deep merge. Deep means that any nested JSON objects will be merged as well.\nYou can remove metadata keys at any level by setting their value to `null`.",
      successDescription: 'Success',
    })
    .input(
      v.object({
        organization_id: v.string(),
        user_id: v.string(),
        public_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
        private_metadata: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Metadata saved on the organization membership that is only visible to your backend.\nThe new object will be merged with the existing value.',
            ),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipSchema),
  getOrganizationsOrganizationIdDomains: oc
    .route({
      method: 'GET',
      path: '/organizations/{organization_id}/domains',
      tags: ['Organization Domains'],
      summary: 'Get a list of all domains of an organization.',
      description: 'Get a list of all domains of an organization.',
      successDescription: 'A list of organization domains',
    })
    .input(
      v.object({
        organization_id: v.string(),
        verified: v.optional(v.string()),
        enrollment_mode: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationDomainsSchema),
  postOrganizationsOrganizationIdDomains: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/domains',
      tags: ['Organization Domains'],
      summary: 'Create a new organization domain.',
      description:
        'Creates a new organization domain. By default the domain is verified, but can be optionally set to unverified.',
      successDescription: 'An organization domain',
    })
    .input(
      v.object({
        organization_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the new domain'))),
        enrollment_mode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
        ),
        verified: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description("The status of domain's verification. Defaults to true"),
          ),
        ),
      }),
    )
    .output(OrganizationDomainSchema),
  deleteOrganizationsOrganizationIdDomainsDomainId: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organization_id}/domains/{domain_id}',
      tags: ['Organization Domains'],
      summary: 'Remove a domain from an organization.',
      description: 'Removes the given domain from the organization.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(DeletedObjectSchema),
  patchOrganizationsOrganizationIdDomainsDomainId: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organization_id}/domains/{domain_id}',
      tags: ['Organization Domains'],
      summary: 'Update an organization domain.',
      description: 'Updates the properties of an existing organization domain.',
      successDescription: 'An organization domain',
    })
    .input(
      v.object({
        organization_id: v.string(),
        domain_id: v.string(),
        enrollment_mode: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The enrollment_mode for the new domain. This can be `automatic_invitation`, `automatic_suggestion`, `manual_invitation` or `enterprise_sso`',
            ),
          ),
        ),
        verified: v.optional(
          v.pipe(v.nullable(v.boolean()), v.description("The status of the domain's verification")),
        ),
      }),
    )
    .output(OrganizationDomainSchema),
  postOrganizationsOrganizationIdDomainsDomainIdVerifyOwnership: oc
    .route({
      method: 'POST',
      path: '/organizations/{organization_id}/domains/{domain_id}/verify_ownership',
      tags: ['Organization Domains'],
      summary: "Mark an organization domain's ownership as verified",
      description:
        "Flips the organization domain's ownership state to verified via the\nmanual override path, bypassing the self-serve TXT DNS challenge. The\ndomain row records strategy=`manual_override` and an\n`organization_domain.ownership_verified` audit event is emitted with the\nsame strategy.\n\nIdempotent: re-calling on an already-verified domain returns the current\nownership state without re-emitting the audit event.",
      successDescription: 'An organization domain',
    })
    .input(v.object({ organization_id: v.string(), domain_id: v.string() }))
    .output(OrganizationDomainSchema),
  getOrganizationDomains: oc
    .route({
      method: 'GET',
      path: '/organization_domains',
      tags: ['Organization Domains'],
      summary: 'List all organization domains',
      description:
        'Retrieves a list of all organization domains within the current instance.\nThis endpoint can be used to list all domains across all organizations\nor filter domains by organization, verification status, enrollment mode, or search query.\n\nThe response includes pagination information and details about each domain\nincluding its verification status, enrollment mode, and associated counts.\n',
      successDescription: 'A list of organization domains',
    })
    .input(
      v.object({
        organization_id: v.optional(v.string()),
        verified: v.optional(v.picklist(['true', 'false'])),
        enrollment_mode: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'manual_invitation',
                'automatic_invitation',
                'automatic_suggestion',
                'enterprise_sso',
                '-manual_invitation',
                '-automatic_invitation',
                '-automatic_suggestion',
                '-enterprise_sso',
              ]),
            ),
          ),
        ),
        query: v.optional(v.string()),
        domains: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
      }),
    )
    .output(OrganizationDomainsSchema),
  postProxyChecks: oc
    .route({
      method: 'POST',
      path: '/proxy_checks',
      tags: ['Proxy Checks'],
      summary: 'Verify the proxy configuration for your domain',
      description:
        "This endpoint can be used to validate that a proxy-enabled domain is operational.\nIt tries to verify that the proxy URL provided in the parameters maps to a functional proxy that can reach the Clerk Frontend API.\n\nYou can use this endpoint before you set a proxy URL for a domain. This way you can ensure that switching to proxy-based\nconfiguration will not lead to downtime for your instance.\n\nThe `proxy_url` parameter allows for testing proxy configurations for domains that don't have a proxy URL yet, or operate on\na different proxy URL than the one provided. It can also be used to re-validate a domain that is already configured to work with a proxy.",
      successDescription:
        "Health check information about a domain's proxy configuration validation attempt.",
    })
    .input(
      v.partial(
        v.object({
          domain_id: v.pipe(
            v.string(),
            v.description('The ID of the domain that will be updated.'),
          ),
          proxy_url: v.pipe(
            v.string(),
            v.description(
              'The full URL of the proxy which will forward requests to the Clerk Frontend API for this domain. e.g. https://example.com/__clerk',
            ),
          ),
        }),
      ),
    )
    .output(ProxyCheckSchema),
  getRedirectUrls: oc
    .route({
      method: 'GET',
      path: '/redirect_urls',
      tags: ['Redirect URLs'],
      summary: 'List all redirect URLs',
      description: 'Lists all whitelisted redirect_urls for the instance',
      successDescription: 'List of Redirect URLs',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(v.array(RedirectURLSchema)),
  postRedirectUrls: oc
    .route({
      method: 'POST',
      path: '/redirect_urls',
      tags: ['Redirect URLs'],
      summary: 'Create a redirect URL',
      description: 'Create a redirect URL',
      successDescription: 'Success',
    })
    .input(
      v.object({
        url: v.pipe(
          v.string(),
          v.description(
            'The full URL value prefixed with `https://` or a custom scheme e.g. `"https://my-app.com/oauth-callback"` or `"my-app://oauth-callback"`',
          ),
        ),
      }),
    )
    .output(RedirectURLSchema),
  getRedirectUrlsId: oc
    .route({
      method: 'GET',
      path: '/redirect_urls/{id}',
      tags: ['Redirect URLs'],
      summary: 'Retrieve a redirect URL',
      description: 'Retrieve the details of the redirect URL with the given ID',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(RedirectURLSchema),
  deleteRedirectUrlsId: oc
    .route({
      method: 'DELETE',
      path: '/redirect_urls/{id}',
      tags: ['Redirect URLs'],
      summary: 'Delete a redirect URL',
      description: 'Remove the selected redirect URL from the whitelist of the instance',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ id: v.string() }))
    .output(DeletedObjectSchema),
  postSignInTokens: oc
    .route({
      method: 'POST',
      path: '/sign_in_tokens',
      tags: ['Sign-in Tokens'],
      summary: 'Create sign-in token',
      description:
        'Creates a new sign-in token and associates it with the given user.\nBy default, sign-in tokens expire in 30 days.\nYou can optionally supply a different duration in seconds using the `expires_in_seconds` property.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        user_id: v.pipe(
          v.string(),
          v.description('The ID of the user that can use the newly created sign in token'),
        ),
        org_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the organization to activate when the user signs in.\nOrganizations must be enabled for the instance, and the user must be a member of the organization.',
            ),
          ),
        ),
        expires_in_seconds: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1))),
            v.description(
              'Optional parameter to specify the life duration of the sign in token in seconds.\nBy default, the duration is 30 days, or 10 minutes when `second_factor_verification` is set.',
            ),
          ),
        ),
        second_factor_verification: v.optional(
          v.pipe(
            v.nullable(v.picklist(['fresh', 'stale'])),
            v.description(
              "Optional parameter that lets a user with a second factor enabled complete the sign in without being prompted for it.\nWhen omitted, redeeming the token completes only the first factor, and the user must still complete their second factor.\n`fresh`: the second factor is treated as verified at sign in. The session token's `fva` claim reports a second factor age of 0.\n`stale`: the second factor is treated as unverified. The session token's `fva` claim reports the maximum second factor age of 99999, so any reverification that requires a second factor prompts the user to complete one.\nHas no effect for users without a second factor enabled.\nA token created with this parameter signs in a user with a second factor enabled without prompting for it, so `expires_in_seconds` defaults to 10 minutes. We recommend keeping it short.",
            ),
          ),
        ),
        honor_lockout: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When `true`, creating the token is rejected with a `user_locked` error if the user is locked, and so is redeeming it. A token rejected on redemption stays pending and can be redeemed once the user is unlocked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.',
          ),
        ),
      }),
    )
    .output(SignInTokenSchema),
  postSignInTokensSignInTokenIdRevoke: oc
    .route({
      method: 'POST',
      path: '/sign_in_tokens/{sign_in_token_id}/revoke',
      tags: ['Sign-in Tokens'],
      summary: 'Revoke the given sign-in token',
      description: 'Revokes a pending sign-in token',
      successDescription: 'Success',
    })
    .input(v.object({ sign_in_token_id: v.string() }))
    .output(SignInTokenSchema),
  getSignUpsId: oc
    .route({
      method: 'GET',
      path: '/sign_ups/{id}',
      tags: ['Sign Ups'],
      summary: 'Retrieve a sign-up by ID',
      description: 'Retrieve the details of the sign-up with the given ID',
      successDescription: 'Success',
    })
    .input(v.object({ id: v.string() }))
    .output(SignUpSchema),
  patchSignUpsId: oc
    .route({
      method: 'PATCH',
      path: '/sign_ups/{id}',
      tags: ['Sign Ups'],
      summary: 'Update a sign-up',
      description: 'Update the sign-up with the given ID',
      successDescription: 'Success',
    })
    .input(
      v.object({
        id: v.string(),
        external_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the guest attempting to sign up as used in your external systems or your previous authentication solution.\nThis will be copied to the resulting user when the sign-up is completed.',
            ),
          ),
        ),
        custom_action: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('If true, the sign-up will be marked as a custom action.'),
          ),
        ),
      }),
    )
    .output(SignUpSchema),
  getOauthApplications: oc
    .route({
      method: 'GET',
      path: '/oauth_applications',
      tags: ['OAuth Applications'],
      summary: 'Get a list of OAuth applications for an instance',
      description:
        'This request returns the list of OAuth applications for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe OAuth applications are ordered by descending creation date.\nMost recent OAuth applications will be returned first.',
      successDescription: 'A list of OAuth applications',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        order_by: v.optional(v.optional(v.string(), '+created_at')),
        name_query: v.optional(v.string()),
        client_id_metadata_document: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(OAuthApplicationsSchema),
  postOauthApplications: oc
    .route({
      method: 'POST',
      path: '/oauth_applications',
      tags: ['OAuth Applications'],
      summary: 'Create an OAuth application',
      description:
        'Creates a new OAuth application with the given name and callback URL for an instance.\nThe callback URL must be a valid URL.\nAll URL schemes are allowed such as `http://`, `https://`, `myapp://`, etc...\n\nTo pre-register a client identified by a Client ID Metadata Document (CIMD), set\n`client_id_metadata_document_url` instead. This requires the new OAuth provider. Only `name` and `scopes` may\nchange it: the metadata document defines the redirect URIs, and Clerk makes the client public with the consent\nscreen and PKCE, without device authorization or token exchange. A request that asks for anything else, such as\nredirect URIs or `consent_screen_enabled: false`, is rejected. When the instance\nalready has an implicitly provisioned client for the URL, that client becomes pre-registered and keeps its\nstored metadata, and its existing scopes unless `scopes` is non-empty. For a new client, the metadata document is fetched before the response is returned. If the\nfetch fails, the client is still registered and `client_id_metadata_document_details.metadata_status` is\n`error`. CIMD clients are public and never have a client secret.',
      successDescription: 'An OAuth application with client secret',
    })
    .input(
      v.object({
        name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The name of the new OAuth application.\nRequired, unless `client_id_metadata_document_url` is set: the name then defaults to the metadata\ndocument's `client_name`, or to the URL's host.\nMax length: 256",
            ),
          ),
        ),
        client_id_metadata_document_url: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The HTTPS URL of a Client ID Metadata Document (CIMD), at most 512 bytes, with a path and without\ncredentials or a fragment. Pre-registers the client the document describes, using the URL as its\n`client_id`. Only `name` and `scopes` change the client. Other fields are rejected when they ask\nfor something a CIMD client can't have, such as redirect URIs or `consent_screen_enabled: false`.",
            ),
            v.metadata({ examples: ['https://mcp-client.example.com/oauth/client-metadata.json'] }),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The callback URL of the new OAuth application'),
            v.metadata({ deprecated: true }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))), 'profile email'),
          v.description(
            "Define the application's built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog.",
          ),
          v.metadata({ examples: ['profile email public_metadata'] }),
        ),
        consent_screen_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description('True to enable a consent screen to display in the authentication flow.'),
        ),
        pkce_required: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
        ),
        audience_uri: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
        ),
        token_exchange_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
        ),
        adopt_audience_resource: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
        ),
        device_authorization_grant_enabled: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page.',
          ),
        ),
        public: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        ),
      }),
    )
    .output(OAuthApplicationWithSecretSchema),
  getOauthApplicationsOauthApplicationId: oc
    .route({
      method: 'GET',
      path: '/oauth_applications/{oauth_application_id}',
      tags: ['OAuth Applications'],
      summary: 'Retrieve an OAuth application by ID',
      description: 'Fetches the OAuth application whose ID matches the provided `id` in the path.',
      successDescription: 'An OAuth application',
    })
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationSchema),
  deleteOauthApplicationsOauthApplicationId: oc
    .route({
      method: 'DELETE',
      path: '/oauth_applications/{oauth_application_id}',
      tags: ['OAuth Applications'],
      summary: 'Delete an OAuth application',
      description:
        "Deletes the given OAuth application.\nThis is not reversible.\n\nDeleting a client identified by a Client ID Metadata Document removes it from the instance's pre-registered\nclients and revokes its tokens. Unless the instance only allows pre-registered clients, the client's next\nOAuth flow provisions it again as an implicitly allowed client.",
      successDescription: 'Deleted Object',
    })
    .input(v.object({ oauth_application_id: v.string() }))
    .output(DeletedObjectSchema),
  patchOauthApplicationsOauthApplicationId: oc
    .route({
      method: 'PATCH',
      path: '/oauth_applications/{oauth_application_id}',
      tags: ['OAuth Applications'],
      summary: 'Update an OAuth application',
      description:
        "Updates an existing OAuth application.\n\nFor a client identified by a Client ID Metadata Document (`client_id_metadata_document` is true), only\n`name` and `scopes` can be updated. Its metadata document and Clerk define the other values, and a request\nthat would change one of them is rejected. An empty `scopes`\nvalue resets the client to the instance's default scopes.",
      successDescription: 'An OAuth application',
    })
    .input(
      v.object({
        oauth_application_id: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The new name of the OAuth application.\nMax length: 256'),
          ),
        ),
        redirect_uris: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('An array of redirect URIs of the new OAuth application'),
          ),
        ),
        callback_url: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description('The new callback URL of the OAuth application'),
            v.metadata({ deprecated: true }),
          ),
        ),
        scopes: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(1024))),
            v.description(
              "Replace the application's complete built-in and custom scope ceiling. Provide scope keys as a space-delimited string. Custom keys must exist in the instance OAuth scope catalog. Required built-in scopes, such as `offline_access`, must be included in the replacement set, otherwise the request is rejected. Omit this field to leave all scope assignments unchanged.",
            ),
            v.metadata({
              examples: ['profile email offline_access public_metadata private_metadata'],
            }),
          ),
        ),
        consent_screen_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable a consent screen to display in the authentication flow. This cannot be disabled for dynamically registered OAuth Applications.',
            ),
          ),
        ),
        pkce_required: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('True to require the Proof Key of Code Exchange (PKCE) flow.'),
          ),
        ),
        audience_uri: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'An absolute resource URI for a confidential application (RFC 8707 section 2). Registers a resource with no accepted scopes, or adopts an unowned resource with confirmation. Every claimed URI remains permanently reserved to this app, including retirement and deletion, and counts toward the instance resource quota. Changing it stops new exchanges from the old audience immediately. Already-issued tokens retain their lifetime. Clearing requires exchange disabled in an earlier update.',
            ),
          ),
        ),
        token_exchange_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable exchanges from the active audience. Requires an audience URI. Disabling preserves target configuration.',
            ),
          ),
        ),
        adopt_audience_resource: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "Confirm adoption of an existing unowned resource, preserving its accepted scopes and target references. Does not override another application's reservation.",
            ),
          ),
        ),
        device_authorization_grant_enabled: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'True to enable the OAuth Device Authorization Grant for this application. Enabling requires the new OAuth IdP and a reachable device verification page. Omit this field to leave the setting unchanged.',
            ),
          ),
        ),
        public: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'If true, this client is public and you can use the Proof Key of Code Exchange (PKCE) flow.',
            ),
          ),
        ),
      }),
    )
    .output(OAuthApplicationSchema),
  putOauthApplicationsOauthApplicationIdLogo: oc
    .route({
      method: 'PUT',
      path: '/oauth_applications/{oauth_application_id}/logo',
      tags: ['OAuth Applications'],
      summary: 'Upload a logo for the OAuth application',
      description:
        "Set or replace an OAuth application's logo by uploading an image file.\nThis endpoint uses the `multipart/form-data` request content type and accepts a file of image type.\nThe file size cannot exceed 10MB.\nOnly the following file content types are supported: `image/jpeg`, `image/png`, `image/gif`, `image/webp`.\nClients identified by a Client ID Metadata Document don't support custom logos. Their `client_image_url` is\nthe logo Clerk imports from the metadata document's `logo_uri`.",
      successDescription: 'An OAuth application',
    })
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationSchema),
  postOauthApplicationsOauthApplicationIdRotateSecret: oc
    .route({
      method: 'POST',
      path: '/oauth_applications/{oauth_application_id}/rotate_secret',
      tags: ['OAuth Applications'],
      summary: 'Rotate the client secret of the given OAuth application',
      description:
        "Rotates the OAuth application's client secret.\nWhen the client secret is rotated, make sure to update it in authorized OAuth clients.\nClients identified by a Client ID Metadata Document are public and have no client secret to rotate.",
      successDescription: 'An OAuth application with client secret',
    })
    .input(v.object({ oauth_application_id: v.string() }))
    .output(OAuthApplicationWithSecretSchema),
  postOauthApplicationsOauthApplicationIdRevokeToken: oc
    .route({
      method: 'POST',
      path: '/oauth_applications/{oauth_application_id}/revoke_token',
      tags: ['OAuth Applications'],
      summary: 'Revoke an OAuth application token',
      description:
        'Revoke both OAuth access token and refresh token for the associated grant for the given OAuth application.\nThe request may specify either token.\nJWT access tokens cannot be revoked.',
      successStatus: 204,
      successDescription: 'Token revoked',
    })
    .input(
      v.object({
        oauth_application_id: v.string(),
        token: v.pipe(
          v.string(),
          v.description(
            'The opaque OAuth access token or refresh token to revoke. All tokens associated with the same OAuth grant are also revoked.',
          ),
        ),
      }),
    ),
  getSamlConnections: oc
    .route({
      method: 'GET',
      path: '/saml_connections',
      tags: ['SAML Connections'],
      summary: 'Get a list of SAML Connections for an instance',
      description:
        'Returns the list of SAML Connections for an instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe SAML Connections are ordered by descending creation date and the most recent will be returned first.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      deprecated: true,
      successDescription: 'A list of SAML Connections',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        organization_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(SAMLConnectionsSchema),
  postSamlConnections: oc
    .route({
      method: 'POST',
      path: '/saml_connections',
      tags: ['SAML Connections'],
      summary: 'Create a SAML Connection',
      description:
        'Create a new SAML Connection.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      deprecated: true,
      successDescription: 'A SAML Connection',
    })
    .input(v.union([v.any(), v.any()]))
    .output(SAMLConnectionSchema),
  getSamlConnectionsSamlConnectionId: oc
    .route({
      method: 'GET',
      path: '/saml_connections/{saml_connection_id}',
      tags: ['SAML Connections'],
      summary: 'Retrieve a SAML Connection by ID',
      description:
        'Fetches the SAML Connection whose ID matches the provided `saml_connection_id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      deprecated: true,
      successDescription: 'A SAML Connection',
    })
    .input(v.object({ saml_connection_id: v.string() }))
    .output(SAMLConnectionSchema),
  deleteSamlConnectionsSamlConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/saml_connections/{saml_connection_id}',
      tags: ['SAML Connections'],
      summary: 'Delete a SAML Connection',
      description:
        'Deletes the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      deprecated: true,
      successDescription: 'Deleted Object',
    })
    .input(v.object({ saml_connection_id: v.string() }))
    .output(DeletedObjectSchema),
  patchSamlConnectionsSamlConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/saml_connections/{saml_connection_id}',
      tags: ['SAML Connections'],
      summary: 'Update a SAML Connection',
      description:
        'Updates the SAML Connection whose ID matches the provided `id` in the path.\nDeprecated: Use the Enterprise Connections API instead. This endpoint will be removed in future versions.',
      deprecated: true,
      successDescription: 'A SAML Connection',
    })
    .input(
      v.object({
        saml_connection_id: v.string(),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The name of the new SAML Connection')),
        ),
        domain: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The domain to use for the new SAML Connection'),
            v.metadata({ deprecated: true }),
          ),
        ),
        domains: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description('A list of the domains on use for the SAML connection'),
          ),
        ),
        idp_entity_id: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The Entity ID as provided by the IdP')),
        ),
        idp_sso_url: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The SSO URL as provided by the IdP')),
        ),
        idp_certificate: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
            ),
            v.metadata({ deprecated: true }),
          ),
        ),
        idp_certificates: v.optional(
          v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
            v.description(
              "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
            ),
          ),
        ),
        idp_metadata_url: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The URL which serves the IdP metadata. If present, it takes priority over the corresponding individual properties and replaces them',
            ),
          ),
        ),
        idp_metadata: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The XML content of the IdP metadata file. If present, it takes priority over the corresponding individual properties',
            ),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The ID of the organization to which users of this SAML Connection will be added',
            ),
          ),
        ),
        attribute_mapping: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  user_id: v.string(),
                  email_address: v.string(),
                  first_name: v.string(),
                  last_name: v.string(),
                }),
              ),
            ),
            v.description(
              "Define the attribute name mapping between Identity Provider and Clerk's user properties",
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Activate or de-activate the SAML Connection'),
          ),
        ),
        sync_user_attributes: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description("Controls whether to update the user's attributes in each sign-in"),
          ),
        ),
        allow_subdomains: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Allow users with an email address subdomain to use this connection in order to authenticate',
            ),
          ),
        ),
        allow_idp_initiated: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enable or deactivate IdP-initiated flows'),
          ),
        ),
        disable_additional_identifications: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Enable or deactivate additional identifications'),
          ),
        ),
        allow_organization_account_linking: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
        ),
        force_authn: v.optional(
          v.pipe(v.boolean(), v.description('Enable or deactivate ForceAuthn')),
        ),
        login_hint: v.optional(
          v.pipe(
            v.nullable(
              v.strictObject({
                mode: v.pipe(
                  v.picklist(['email_address', 'custom_attribute', 'off']),
                  v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                ),
                source: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                    ),
                  ),
                ),
              }),
            ),
            v.description('Configuration for the login_hint sent to the IdP on SSO sign-in'),
          ),
        ),
        consent_verified_domains_deletion: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'When enabling the connection, controls behavior when verified domains used for enrollment modes like automatic invitation or automatic suggestion already exist for the same domain. If true, those verified domains are removed and the connection is enabled. If false or omitted, the request fails when any such verified domain exists.',
            ),
          ),
        ),
      }),
    )
    .output(SAMLConnectionSchema),
  getEnterpriseConnections: oc
    .route({
      method: 'GET',
      path: '/enterprise_connections',
      tags: ['Enterprise Connections'],
      summary: 'List enterprise connections',
      description:
        'Returns the list of enterprise connections for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.',
      successDescription: 'A list of enterprise connections',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        organization_id: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(EnterpriseConnectionsSchema),
  postEnterpriseConnections: oc
    .route({
      method: 'POST',
      path: '/enterprise_connections',
      tags: ['Enterprise Connections'],
      summary: 'Create an enterprise connection',
      description: 'Create a new enterprise connection.',
      successStatus: 201,
      successDescription: 'An enterprise connection',
    })
    .input(
      v.strictObject({
        name: v.pipe(v.string(), v.description('The display name of the connection')),
        provider: v.pipe(
          v.picklist([
            'saml_custom',
            'saml_okta',
            'saml_google',
            'saml_microsoft',
            'oidc_custom',
            'oidc_github_enterprise',
            'oidc_gitlab',
          ]),
          v.description(
            'The identity provider (e.g. saml_custom, oidc_custom, oidc_github_enterprise, oidc_gitlab)',
          ),
        ),
        domains: v.pipe(
          v.pipe(v.array(v.string()), v.minLength(1)),
          v.description(
            'Domains associated with the enterprise connection (required; at least one). Values are normalized to lowercase. Each domain must be a valid fully qualified domain name.',
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Organization ID when the connection is linked to an organization'),
          ),
        ),
        allow_organization_account_linking: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the enterprise connection is active. When true, IdP metadata must be provided via the `saml` object.',
            ),
          ),
        ),
        saml: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
                  idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
                  idp_certificate: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  idp_certificates: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                    v.description(
                      "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    ),
                  ),
                  idp_metadata_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL to IdP metadata'),
                  ),
                  idp_metadata: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw IdP metadata XML'),
                  ),
                  attribute_mapping: v.pipe(
                    v.nullable(
                      v.partial(
                        v.strictObject({
                          user_id: v.nullable(v.string()),
                          email_address: v.nullable(v.string()),
                          first_name: v.nullable(v.string()),
                          last_name: v.nullable(v.string()),
                        }),
                      ),
                    ),
                    v.description('Attribute mapping for SAML attributes'),
                  ),
                  allow_subdomains: v.nullable(v.boolean()),
                  allow_idp_initiated: v.nullable(v.boolean()),
                  force_authn: v.nullable(v.boolean()),
                  login_hint: v.pipe(
                    v.nullable(
                      v.strictObject({
                        mode: v.pipe(
                          v.picklist(['email_address', 'custom_attribute', 'off']),
                          v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                        ),
                        source: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Configuration for the login_hint sent to the IdP on SSO sign-in',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML (e.g. provider is saml_custom).\nUse this to set IdP configuration, attribute mapping, and other SAML-specific settings at creation time.',
            ),
          ),
        ),
        oidc: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
                  client_secret: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC client secret'),
                  ),
                  discovery_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC discovery URL'),
                  ),
                  auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
                  token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
                  user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
                  requires_pkce: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. provider is oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            ),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                name: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.description('Display name for the custom attribute'),
                ),
                key: v.pipe(
                  v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
                  v.description("Key used to store the attribute in the user's metadata"),
                ),
                sso_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('Path to extract the attribute value from SSO claims'),
                  ),
                ),
                scim_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'GJSON path to extract the attribute value from SCIM user resources',
                    ),
                  ),
                ),
                directory_path: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                    ),
                  ),
                ),
                multi_valued: v.optional(
                  v.pipe(
                    v.boolean(),
                    v.description(
                      'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                    ),
                  ),
                ),
              }),
            ),
            v.description(
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
            ),
          ),
        ),
      }),
    )
    .output(EnterpriseConnectionSchema),
  getEnterpriseConnectionsEnterpriseConnectionId: oc
    .route({
      method: 'GET',
      path: '/enterprise_connections/{enterprise_connection_id}',
      tags: ['Enterprise Connections'],
      summary: 'Retrieve an enterprise connection',
      description:
        'Fetches the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      successDescription: 'An enterprise connection',
    })
    .input(v.object({ enterprise_connection_id: v.string() }))
    .output(EnterpriseConnectionSchema),
  deleteEnterpriseConnectionsEnterpriseConnectionId: oc
    .route({
      method: 'DELETE',
      path: '/enterprise_connections/{enterprise_connection_id}',
      tags: ['Enterprise Connections'],
      summary: 'Delete an enterprise connection',
      description:
        'Deletes the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ enterprise_connection_id: v.string() }))
    .output(DeletedObjectSchema),
  patchEnterpriseConnectionsEnterpriseConnectionId: oc
    .route({
      method: 'PATCH',
      path: '/enterprise_connections/{enterprise_connection_id}',
      tags: ['Enterprise Connections'],
      summary: 'Update an enterprise connection',
      description:
        "Updates the enterprise connection whose ID matches the provided `enterprise_connection_id` in the path.\nWhen enabling the connection (setting `active` to true), any existing verified organization domains that match the connection's domains (e.g. used for enrollment modes like automatic invitation) may be deleted so the connection can be enabled.",
      successDescription: 'An enterprise connection',
    })
    .input(
      v.object({
        enterprise_connection_id: v.string(),
        name: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The display name of the enterprise connection'),
          ),
        ),
        domains: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Domains associated with the enterprise connection. Values are normalized to lowercase.\nEmpty array means ignored (no change); non-empty array means set domains to the given list (replaces existing).',
            ),
          ),
        ),
        active: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether the enterprise connection is active. When set to true (enabling), any existing verified organization domains for the same domain(s) will be removed so the connection can be enabled.',
            ),
          ),
        ),
        sync_user_attributes: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to sync user attributes on sign-in'),
          ),
        ),
        disable_additional_identifications: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to disable additional identifications'),
          ),
        ),
        allow_organization_account_linking: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Whether this connection supports account linking via organization membership',
            ),
          ),
        ),
        organization_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Organization ID to link to this enterprise connection. Only linking is supported; sending this field sets or changes the linked organization. There is no way to unlink an organization once linked.',
            ),
          ),
        ),
        saml: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  name: v.pipe(
                    v.nullable(v.string()),
                    v.description('Display name of the SAML connection'),
                  ),
                  idp_entity_id: v.pipe(v.nullable(v.string()), v.description('IdP entity ID')),
                  idp_sso_url: v.pipe(v.nullable(v.string()), v.description('IdP SSO URL')),
                  idp_certificate: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      "Deprecated, use idp_certificates. One X.509 certificate, PEM or bare base64, or several concatenated PEM certificates; replaces the connection's whole certificate set",
                    ),
                    v.metadata({ deprecated: true }),
                  ),
                  idp_certificates: v.pipe(
                    v.pipe(v.array(v.string()), v.minLength(1), v.maxLength(5)),
                    v.description(
                      "The IdP X.509 signing certificates the connection trusts, one per entry, in PEM or bare base64. Replaces the connection's whole certificate set and takes precedence over idp_certificate",
                    ),
                  ),
                  idp_metadata_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('URL to IdP metadata'),
                  ),
                  idp_metadata: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw IdP metadata XML'),
                  ),
                  attribute_mapping: v.pipe(
                    v.nullable(
                      v.partial(
                        v.strictObject({
                          user_id: v.nullable(v.string()),
                          email_address: v.nullable(v.string()),
                          first_name: v.nullable(v.string()),
                          last_name: v.nullable(v.string()),
                        }),
                      ),
                    ),
                    v.description('Attribute mapping for SAML attributes'),
                  ),
                  allow_subdomains: v.nullable(v.boolean()),
                  allow_idp_initiated: v.nullable(v.boolean()),
                  force_authn: v.nullable(v.boolean()),
                  login_hint: v.pipe(
                    v.nullable(
                      v.strictObject({
                        mode: v.pipe(
                          v.picklist(['email_address', 'custom_attribute', 'off']),
                          v.description('Controls the login_hint sent to the IdP on SSO sign-in'),
                        ),
                        source: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
                            ),
                          ),
                        ),
                      }),
                    ),
                    v.description(
                      'Configuration for the login_hint sent to the IdP on SSO sign-in',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'SAML connection-specific properties. Only applied when the enterprise connection uses SAML.\nUse this to update IdP configuration, attribute mapping, and other SAML-specific settings.',
            ),
          ),
        ),
        oidc: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.strictObject({
                  client_id: v.pipe(v.nullable(v.string()), v.description('OIDC client ID')),
                  client_secret: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC client secret'),
                  ),
                  discovery_url: v.pipe(
                    v.nullable(v.string()),
                    v.description('OIDC discovery URL'),
                  ),
                  auth_url: v.pipe(v.nullable(v.string()), v.description('OIDC authorization URL')),
                  token_url: v.pipe(v.nullable(v.string()), v.description('OIDC token URL')),
                  user_info_url: v.pipe(v.nullable(v.string()), v.description('OIDC userinfo URL')),
                  requires_pkce: v.pipe(
                    v.nullable(v.boolean()),
                    v.description(
                      'Whether PKCE is required (must be true for public clients with no client secret)',
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              'OIDC connection-specific properties. Only applied when the enterprise connection uses OIDC (e.g. oidc_custom, oidc_github_enterprise, or oidc_gitlab).',
            ),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.strictObject({
                  name: v.pipe(
                    v.pipe(v.string(), v.minCodePoints(1)),
                    v.description('Display name for the custom attribute'),
                  ),
                  key: v.pipe(
                    v.pipe(v.string(), v.regex(/^[^_][A-Za-z0-9_-]*$/), v.minCodePoints(1)),
                    v.description("Key used to store the attribute in the user's metadata"),
                  ),
                  sso_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('Path to extract the attribute value from SSO claims'),
                    ),
                  ),
                  scim_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'GJSON path to extract the attribute value from SCIM user resources',
                      ),
                    ),
                  ),
                  directory_path: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'The new name for `scim_path`. Send either one, or both with the same value; sending both with different values is rejected.',
                      ),
                    ),
                  ),
                  multi_valued: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description(
                        'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
                      ),
                    ),
                  ),
                }),
              ),
            ),
            v.description(
              "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning. Requires the custom attributes feature to be enabled for the instance.",
            ),
          ),
        ),
      }),
    )
    .output(EnterpriseConnectionSchema),
  getEnterpriseConnectionsEnterpriseConnectionIdTestRuns: oc
    .route({
      method: 'GET',
      path: '/enterprise_connections/{enterprise_connection_id}/test_runs',
      tags: ['Enterprise Connections'],
      summary: 'List enterprise connection test runs',
      description:
        'Returns a paginated list of SAML or OIDC debug test runs for an enterprise connection.',
      successDescription: 'A list of enterprise connection test runs',
    })
    .input(
      v.object({
        enterprise_connection_id: v.string(),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['pending', 'success', 'failed'])),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(EnterpriseConnectionTestRunsSchema),
  postEnterpriseConnectionsEnterpriseConnectionIdTestRuns: oc
    .route({
      method: 'POST',
      path: '/enterprise_connections/{enterprise_connection_id}/test_runs',
      tags: ['Enterprise Connections'],
      summary: 'Create an enterprise connection test run',
      description: 'Returns a short-lived URL that starts the IdP test flow for this connection.',
      successDescription: 'A URL to initiate an enterprise connection test run',
    })
    .input(v.object({ enterprise_connection_id: v.string() }))
    .output(EnterpriseConnectionTestRunResponseSchema),
  postTestingTokens: oc
    .route({
      method: 'POST',
      path: '/testing_tokens',
      tags: ['Testing Tokens'],
      summary: 'Retrieve a new testing token',
      description: 'Retrieve a new testing token.',
      successDescription: 'A Testing Token',
    })
    .output(TestingTokenSchema),
  getOrganizationMemberships: oc
    .route({
      method: 'GET',
      path: '/organization_memberships',
      tags: ['Organization Memberships'],
      summary: 'Get a list of all organization memberships within an instance.',
      description: 'Retrieves all organization user memberships for the given instance.',
      successDescription: 'A list of organization memberships',
    })
    .input(
      v.object({
        order_by: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(OrganizationMembershipsSchema),
  getWaitlistEntries: oc
    .route({
      method: 'GET',
      path: '/waitlist_entries',
      tags: ['Waitlist Entries'],
      summary: 'List all waitlist entries',
      description:
        'Retrieve a list of waitlist entries for the instance.\nEntries are ordered by creation date in descending order by default.\nSupports filtering by email address or status and pagination with limit and offset parameters.',
      successDescription: 'List of waitlist entries',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        query: v.optional(v.string()),
        status: v.optional(v.picklist(['pending', 'invited', 'completed', 'rejected'])),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
      }),
    )
    .output(
      v.object({
        data: v.array(WaitlistEntrySchema),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total number of waitlist entries'),
        ),
      }),
    ),
  postWaitlistEntries: oc
    .route({
      method: 'POST',
      path: '/waitlist_entries',
      tags: ['Waitlist Entries'],
      summary: 'Create a waitlist entry',
      description:
        'Creates a new waitlist entry for the given email address.\nIf the email address is already on the waitlist, no new entry will be created and the existing waitlist entry will be returned.',
      successDescription: 'A Waitlist Entry',
    })
    .input(
      v.object({
        email_address: v.pipe(
          v.string(),
          v.description('The email address to add to the waitlist'),
        ),
        notify: v.pipe(
          v.optional(v.nullable(v.boolean()), true),
          v.description(
            'Optional flag which denotes whether a confirmation email should be sent to the given email address.\nDefaults to `true`.',
          ),
        ),
      }),
    )
    .output(WaitlistEntrySchema),
  deleteWaitlistEntriesWaitlistEntryId: oc
    .route({
      method: 'DELETE',
      path: '/waitlist_entries/{waitlist_entry_id}',
      tags: ['Waitlist Entries'],
      summary: 'Delete a pending waitlist entry',
      description: 'Delete a pending waitlist entry.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ waitlist_entry_id: v.string() }))
    .output(DeletedObjectSchema),
  postWaitlistEntriesWaitlistEntryIdInvite: oc
    .route({
      method: 'POST',
      path: '/waitlist_entries/{waitlist_entry_id}/invite',
      tags: ['Waitlist Entries'],
      summary: 'Invite a waitlist entry',
      description: 'Send an invite to the email address in a waitlist entry.',
      successDescription: 'A Waitlist Entry',
    })
    .input(
      v.object({
        waitlist_entry_id: v.string(),
        ignore_existing: v.optional(
          v.pipe(
            v.optional(v.nullable(v.boolean()), false),
            v.description(
              "Whether an invitation should be created if there is already an existing invitation for this email address, or it's claimed by another user.",
            ),
          ),
        ),
      }),
    )
    .output(WaitlistEntrySchema),
  postWaitlistEntriesWaitlistEntryIdReject: oc
    .route({
      method: 'POST',
      path: '/waitlist_entries/{waitlist_entry_id}/reject',
      tags: ['Waitlist Entries'],
      summary: 'Reject a waitlist entry',
      description: 'Reject a waitlist entry.',
      successDescription: 'A Waitlist Entry',
    })
    .input(v.object({ waitlist_entry_id: v.string() }))
    .output(WaitlistEntrySchema),
  getCommercePlans: oc
    .route({
      method: 'GET',
      path: '/commerce/plans',
      tags: ['Commerce'],
      summary: 'List all commerce plans',
      description:
        'Returns a list of all commerce plans for the instance. The plans are returned sorted by creation date,\nwith the newest plans appearing first. This includes both free and paid plans. Pagination is supported.',
      successDescription: 'A list of commerce plans.',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        payer_type: v.optional(v.picklist(['user', 'org'])),
      }),
    )
    .output(PaginatedCommercePlanResponseSchema),
  getCommerceSubscriptionItems: oc
    .route({
      method: 'GET',
      path: '/commerce/subscription_items',
      tags: ['Commerce'],
      summary: 'List all subscription items',
      description:
        'Returns a list of all subscription items for the instance. The subscription items are returned sorted by creation date,\nwith the newest appearing first. This includes subscriptions for both users and organizations. Pagination is supported.',
      successDescription: 'A list of commerce subscription items.',
    })
    .input(
      v.object({
        paginated: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        status: v.optional(v.picklist(['active', 'ended', 'past_due', 'upcoming', 'free_trial'])),
        payer_type: v.optional(v.picklist(['user', 'org'])),
        plan_id: v.optional(v.string()),
        include_free: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        query: v.optional(v.string()),
        user_id: v.optional(v.string()),
        organization_id: v.optional(v.string()),
      }),
    )
    .output(PaginatedCommerceSubscriptionItemResponseSchema),
  deleteCommerceSubscriptionItemsSubscriptionItemId: oc
    .route({
      method: 'DELETE',
      path: '/commerce/subscription_items/{subscription_item_id}',
      tags: ['Commerce'],
      summary: 'Cancel a subscription item',
      description:
        'Cancel a specific subscription item. The subscription item can be canceled immediately or at the end of the current billing period.',
      successDescription: 'A commerce subscription item.',
    })
    .input(
      v.object({
        subscription_item_id: v.string(),
        end_now: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(CommerceSubscriptionItemSchema),
  postBillingSubscriptionItemsSubscriptionItemIdExtendFreeTrial: oc
    .route({
      method: 'POST',
      path: '/billing/subscription_items/{subscription_item_id}/extend_free_trial',
      tags: ['Billing'],
      summary: 'Extend free trial for a subscription item',
      description:
        'Extends the free trial period for a specific subscription item to the specified timestamp.\nThe subscription item must be currently in a free trial period, and the plan must support free trials.\nThe timestamp must be in the future and not more than 365 days from the end of the current trial period\nThis operation is idempotent - repeated requests with the same timestamp will not change the trial period.',
      successDescription: 'A commerce subscription item.',
    })
    .input(
      v.object({
        subscription_item_id: v.string(),
        extend_to: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
          ),
          v.metadata({ examples: ['2026-01-08T00:00:00Z'] }),
        ),
      }),
    )
    .output(CommerceSubscriptionItemSchema),
  postBillingSubscriptionItemsSubscriptionItemIdPriceTransition: oc
    .route({
      method: 'POST',
      path: '/billing/subscription_items/{subscription_item_id}/price_transition',
      tags: ['Billing'],
      summary: 'Create a price transition for a subscription item',
      description:
        'Creates a price transition for the specified subscription item.\nThis may create an upcoming subscription item or activate immediately depending on plan and payer rules.',
      successDescription: 'A commerce price transition.',
    })
    .input(
      v.object({
        subscription_item_id: v.string(),
        from_price_id: v.pipe(
          v.string(),
          v.description('The current price ID of the subscription item.'),
        ),
        to_price_id: v.pipe(v.string(), v.description('The target price ID to transition to.')),
      }),
    )
    .output(CommercePriceTransitionResponseSchema),
  postBillingSubscriptionItemsSubscriptionItemIdDiscounts: oc
    .route({
      method: 'POST',
      path: '/billing/subscription_items/{subscription_item_id}/discounts',
      tags: ['Billing'],
      summary: 'Apply a discount to a subscription item',
      description:
        'Applies an existing discount to a subscription item.\nManual application is an override path: self-serve distribution rules are not enforced.\nAt most one active discount is allowed per subscription item; applying a different\ndiscount replaces the currently active one. Re-applying the same active discount returns a conflict.',
      successDescription: 'A commerce discount redemption.',
    })
    .input(
      v.object({
        subscription_item_id: v.string(),
        discount_id: v.pipe(
          v.string(),
          v.description('The ID of the discount to apply to the subscription item.'),
        ),
      }),
    )
    .output(CommerceDiscountRedemptionResponseSchema),
  deleteBillingSubscriptionItemsSubscriptionItemIdDiscountsDiscountId: oc
    .route({
      method: 'DELETE',
      path: '/billing/subscription_items/{subscription_item_id}/discounts/{discount_id}',
      tags: ['Billing'],
      summary: 'Remove a discount from a subscription item',
      description:
        "Removes the active discount from a subscription item.\nThe discount_id must match the subscription item's currently active discount.",
      successDescription: 'A commerce discount redemption.',
    })
    .input(v.object({ subscription_item_id: v.string(), discount_id: v.string() }))
    .output(CommerceDiscountRedemptionResponseSchema),
  getOrganizationPermissions: oc
    .route({
      method: 'GET',
      path: '/organization_permissions',
      tags: ['Organization Permissions'],
      summary: 'Get a list of all organization permissions',
      description: 'Retrieves all organization permissions for the given instance.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.string()),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(PermissionsSchema),
  postOrganizationPermissions: oc
    .route({
      method: 'POST',
      path: '/organization_permissions',
      tags: ['Organization Permissions'],
      summary: 'Create a new organization permission',
      description: 'Creates a new organization permission for the given instance.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        name: v.pipe(v.string(), v.description('The name of the permission.')),
        key: v.pipe(
          v.string(),
          v.description(
            'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores, for example "org:billing:manage" or "org:team:read". Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
      }),
    )
    .output(PermissionSchema),
  getOrganizationPermissionsPermissionId: oc
    .route({
      method: 'GET',
      path: '/organization_permissions/{permission_id}',
      tags: ['Organization Permissions'],
      summary: 'Get an organization permission',
      description: 'Retrieves the details of an organization permission.',
      successDescription: 'Success',
    })
    .input(v.object({ permission_id: v.string() }))
    .output(PermissionSchema),
  deleteOrganizationPermissionsPermissionId: oc
    .route({
      method: 'DELETE',
      path: '/organization_permissions/{permission_id}',
      tags: ['Organization Permissions'],
      summary: 'Delete an organization permission',
      description: 'Deletes an organization permission.\nSystem permissions cannot be deleted.',
      successDescription: 'Deleted Object',
    })
    .input(v.object({ permission_id: v.string() }))
    .output(DeletedObjectSchema),
  patchOrganizationPermissionsPermissionId: oc
    .route({
      method: 'PATCH',
      path: '/organization_permissions/{permission_id}',
      tags: ['Organization Permissions'],
      summary: 'Update an organization permission',
      description:
        'Updates the properties of an existing organization permission.\nSystem permissions cannot be updated.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        permission_id: v.string(),
        name: v.optional(v.pipe(v.string(), v.description('The name of the permission.'))),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The key of the permission. Must have the format "org:feature:action" where feature and action are segments consisting of lowercase letters, digits, or underscores. Cannot begin with "org:sys_" as that prefix is reserved for system permissions.',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the permission.')),
        ),
      }),
    )
    .output(PermissionSchema),
  getRoleSets: oc
    .route({
      method: 'GET',
      path: '/role_sets',
      tags: ['Role Sets'],
      summary: 'Get a list of role sets',
      description:
        'Returns a list of role sets for the instance.\nResults can be paginated using the optional `limit` and `offset` query parameters.\nThe role sets are ordered by descending creation date by default.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        order_by: v.optional(v.optional(v.string(), '-created_at')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 0 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(0),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(RoleSetsSchema),
  postRoleSets: oc
    .route({
      method: 'POST',
      path: '/role_sets',
      tags: ['Role Sets'],
      summary: 'Create a role set',
      description:
        "Creates a new role set with the given name and roles.\nThe key must be unique for the instance and start with the 'role_set:' prefix, followed by lowercase alphanumeric characters and underscores only.\nYou must provide at least one role and specify a default role key and creator role key.",
      successDescription: 'Success',
    })
    .input(
      v.strictObject({
        name: v.pipe(v.string(), v.description('The name of the new role set')),
        key: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.\nIf not provided, a key will be generated from the name.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role set')),
        ),
        default_role_key: v.pipe(
          v.string(),
          v.description(
            'The key of the role to use as the default role for new organization members.\nMust be one of the roles in the `roles` array.',
          ),
        ),
        creator_role_key: v.pipe(
          v.string(),
          v.description(
            'The key of the role to assign to organization creators.\nMust be one of the roles in the `roles` array.',
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['initial', 'custom']),
            v.description(
              'The type of the role set. "initial" role sets are the default for new organizations.\nOnly one role set can be "initial" per instance.',
            ),
          ),
        ),
        roles: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of role keys to include in the role set.\nMust contain at least one role and no more than 10 roles.',
          ),
        ),
      }),
    )
    .output(RoleSetSchema),
  getRoleSetsRoleSetKeyOrId: oc
    .route({
      method: 'GET',
      path: '/role_sets/{role_set_key_or_id}',
      tags: ['Role Sets'],
      summary: 'Retrieve a role set',
      description: 'Retrieves an existing role set by its key or ID.',
      successDescription: 'Success',
    })
    .input(v.object({ role_set_key_or_id: v.string() }))
    .output(RoleSetSchema),
  patchRoleSetsRoleSetKeyOrId: oc
    .route({
      method: 'PATCH',
      path: '/role_sets/{role_set_key_or_id}',
      tags: ['Role Sets'],
      summary: 'Update a role set',
      description:
        'Updates an existing role set.\nYou can update the name, key, description, type, default role, or creator role.\nAll parameters are optional - you can update only the fields you want to change.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        role_set_key_or_id: v.string(),
        name: v.optional(
          v.pipe(v.nullable(v.string()), v.description('The new name for the role set')),
        ),
        key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "A unique key for the role set. Must start with 'role_set:' and contain only lowercase alphanumeric characters and underscores.",
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Optional description for the role set')),
        ),
        type: v.optional(
          v.pipe(
            v.nullable(v.literal('initial')),
            v.description(
              'Set to "initial" to make this the default role set for new organizations.\nOnly one role set can be "initial" per instance; setting this will change any existing initial role set to "custom".',
            ),
          ),
        ),
        default_role_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the role to use as the default role for new organization members.\nMust be an existing role in the role set.',
            ),
          ),
        ),
        creator_role_key: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The key of the role to assign to organization creators.\nMust be an existing role in the role set.',
            ),
          ),
        ),
      }),
    )
    .output(RoleSetSchema),
  postRoleSetsRoleSetKeyOrIdReplace: oc
    .route({
      method: 'POST',
      path: '/role_sets/{role_set_key_or_id}/replace',
      tags: ['Role Sets'],
      summary: 'Replace a role set',
      description:
        'Replaces a role set with another role set. This is functionally equivalent to deleting\nthe role set but allows for atomic replacement with migration support.\nOrganizations using this role set will be migrated to the destination role set.',
      successDescription: 'Deleted Object',
    })
    .input(
      v.object({
        role_set_key_or_id: v.string(),
        dest_role_set_key: v.pipe(v.string(), v.description('The key of the destination role set')),
        reassignment_mappings: v.optional(
          v.pipe(
            ReassignmentMappingsSchema,
            v.description(
              'Mappings from source role keys to destination role keys.\nRequired if members have roles that need to be reassigned.',
            ),
          ),
        ),
      }),
    )
    .output(DeletedObjectSchema),
  postRoleSetsRoleSetKeyOrIdRoles: oc
    .route({
      method: 'POST',
      path: '/role_sets/{role_set_key_or_id}/roles',
      tags: ['Role Sets'],
      summary: 'Add roles to a role set',
      description:
        'Adds one or more roles to an existing role set.\nYou can optionally update the default role or creator role when adding new roles.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        role_set_key_or_id: v.string(),
        role_keys: v.pipe(
          v.array(v.string()),
          v.description(
            'Array of role keys to add to the role set.\nMust contain at least one role and no more than 10 roles.',
          ),
        ),
        default_role_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally update the default role to one of the newly added roles.'),
          ),
        ),
        creator_role_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Optionally update the creator role to one of the newly added roles.'),
          ),
        ),
      }),
    )
    .output(RoleSetSchema),
  postRoleSetsRoleSetKeyOrIdRolesReplace: oc
    .route({
      method: 'POST',
      path: '/role_sets/{role_set_key_or_id}/roles/replace',
      tags: ['Role Sets'],
      summary: 'Replace a role in a role set',
      description:
        'Replaces a role in a role set with another role. This atomically removes\nthe source role and reassigns any members to the destination role.',
      successDescription: 'Success',
    })
    .input(
      v.object({
        role_set_key_or_id: v.string(),
        role_key: v.pipe(
          v.string(),
          v.description('The key of the role to remove from the role set'),
        ),
        to_role_key: v.pipe(
          v.string(),
          v.description('The key of the role to reassign members to'),
        ),
      }),
    )
    .output(RoleSetSchema),
  getLogs: oc
    .route({
      method: 'GET',
      path: '/logs',
      tags: ['Logs'],
      summary: 'List all logs',
      description:
        'Returns a list of logs for the authenticated instance.\n\nUse it to find specific events, such as one user\'s failed sign-ins or\nevery event in a trace. Narrow the search with filters and a time range\n(`event_time_after` and `event_time_before`), and stop paginating once\nyou have what you need. Syncing or exporting logs through this endpoint\nisn\'t allowed; use log drains, part of the Enterprise plan, instead.\n\nResults are paginated with cursors. The `next_page_status` field in the\ncursor object says whether more results exist:\n- `"true"`: more results are available. Pass `starting_after` to get the\n  next page.\n- `"unknown"`: to keep latency predictable, the server read only part of\n  the time range, reported as `searched_from` and `searched_to`. More\n  matches may exist in the rest of the range; pass `starting_after` to\n  keep searching.\n- `"false"`: no more results exist within the requested range.\n\nResults never go back further than the plan\'s log retention.\n`retention_floor` in the cursor object is the oldest timestamp the plan\ncan return. `retention_limit_reached` is `true` when `next_page_status`\nis `"false"` because the search ended at that floor, either because\n`event_time_after` asked for older events or because it was omitted.',
      successDescription: 'A list of log entries with cursor-based pagination.',
    })
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        starting_after: v.optional(v.string()),
        ending_before: v.optional(v.string()),
        subject: v.optional(v.string()),
        actor: v.optional(v.string()),
        user_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user_2abcDEF'] }))),
        identifier: v.optional(v.pipe(v.string(), v.metadata({ examples: ['ana@example.com'] }))),
        trace_id: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-f]{32}$/)),
            v.metadata({ examples: ['1234567890abcdef1234567890abcdef'] }),
          ),
        ),
        type: v.optional(v.string()),
        client_id: v.optional(v.string()),
        session_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['sess_2abcDEF'] }))),
        impersonator_user_id: v.optional(v.string()),
        ip_address: v.optional(v.string()),
        payload_filter: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'object' || input === null || Array.isArray(input)) return input
              const out = Object.entries(input).reduce<{ [k: string]: unknown }>(
                (acc, [key, value]) => {
                  const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                  return name === undefined ? acc : { ...acc, [name]: value }
                },
                {},
              )
              return Object.keys(out).length > 0 ? out : input
            }),
            v.record(v.string(), v.string()),
          ),
        ),
        payload_fields: v.optional(v.string()),
        filter_match: v.optional(v.optional(v.picklist(['all', 'any']), 'all')),
        event_time_after: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705315800000] }),
          ),
        ),
        event_time_before: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [1705319400000] }),
          ),
        ),
        end_user_facing_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        view: v.optional(v.optional(v.picklist(['flat', 'grouped']), 'grouped')),
        group_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.union([
              v.intersect([LogSchema, v.object({ object: v.literal('log') })]),
              v.intersect([LogGroupSchema, v.object({ object: v.literal('log_group') })]),
            ]),
          ),
          v.description(
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.partial(
              v.object({
                starting_after: v.pipe(
                  v.nullable(v.string()),
                  v.description('Cursor to fetch the next page of results.'),
                ),
                ending_before: v.pipe(
                  v.nullable(v.string()),
                  v.description('Cursor to fetch the previous page of results.'),
                ),
                has_next_page: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                  ),
                ),
                next_page_status: v.pipe(
                  v.picklist(['true', 'false', 'unknown']),
                  v.description(
                    'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                  ),
                ),
                retention_limit_reached: v.pipe(
                  v.boolean(),
                  v.description(
                    'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                  ),
                ),
                retention_days: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                  ),
                ),
                retention_floor: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                  ),
                ),
                searched_from: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                  ),
                ),
                searched_to: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                  ),
                ),
              }),
            ),
            v.description('Cursor information for pagination.'),
          ),
        ),
      }),
    ),
  getLogsSchemas: oc
    .route({
      method: 'GET',
      path: '/logs/schemas',
      tags: ['Logs'],
      summary: 'Retrieve the payload schema of a log event type',
      description:
        "Returns the payload schema of a log event type: which fields its\npayload carries, addressed by the dot-paths that the `payload_filter`\nand `payload_fields` parameters of the list endpoint accept.\n\n`type` accepts a concrete event type (`sign_in.completed`), a\ntrailing-`*` wildcard (`sign_in.*`), or a bare family name (`sign_in`,\nnormalized to `sign_in.*` when no concrete type matches — the\nresponse's `event_type`\nechoes the normalized form). For wildcard lookups the fields are the\nintersection across every matching event type, and `matched_event_types`\nlists what the intersection was computed over; per-type metadata\n(description, severity, docs_group) is present only for concrete types.",
      successDescription: 'The payload schema of a log event type.',
    })
    .input(v.object({ type: v.pipe(v.string(), v.metadata({ examples: ['sign_in.*'] })) }))
    .output(LogSchemaSchema),
  getLogsTypes: oc
    .route({
      method: 'GET',
      path: '/logs/types',
      tags: ['Logs'],
      summary: 'List all log event types',
      description:
        'Returns every event type the instance can see in its logs, each with\nits payload schema, sorted by `event_type`. Each entry is the same as\nthe response of `GET /logs/schemas` for that type.\n\nUse it to discover the values that the `type` parameter of the list\nendpoint accepts, and the payload fields each one carries. The list is\nnot paginated. Event types whose logs are enabled per instance (such as\n`sms.*` and `email.*`) are listed only once enabled.',
      successDescription: 'Every log event type the instance can see, with its payload schema.',
    })
    .output(LogSchemaListSchema),
  getLogsGroupsGroupIdEvents: oc
    .route({
      method: 'GET',
      path: '/logs/groups/{group_id}/events',
      tags: ['Logs'],
      summary: "List an event group's logs",
      description:
        'Returns the log entries of one event group past the ones a grouped\npage of `GET /logs` includes, oldest first, for loading\nmore of a group. Accepts the same event filters as listing logs, so a\nfiltered page keeps loading only matching events.',
      successDescription: 'A list of log entries with cursor-based pagination.',
    })
    .input(
      v.object({
        group_id: v.string(),
        started_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(500),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        starting_after: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        data: v.pipe(
          v.array(
            v.union([
              v.intersect([LogSchema, v.object({ object: v.literal('log') })]),
              v.intersect([LogGroupSchema, v.object({ object: v.literal('log_group') })]),
            ]),
          ),
          v.description(
            'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
          ),
        ),
        cursor: v.optional(
          v.pipe(
            v.partial(
              v.object({
                starting_after: v.pipe(
                  v.nullable(v.string()),
                  v.description('Cursor to fetch the next page of results.'),
                ),
                ending_before: v.pipe(
                  v.nullable(v.string()),
                  v.description('Cursor to fetch the previous page of results.'),
                ),
                has_next_page: v.pipe(
                  v.boolean(),
                  v.description(
                    'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
                  ),
                ),
                next_page_status: v.pipe(
                  v.picklist(['true', 'false', 'unknown']),
                  v.description(
                    'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
                  ),
                ),
                retention_limit_reached: v.pipe(
                  v.boolean(),
                  v.description(
                    'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
                  ),
                ),
                retention_days: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
                  ),
                ),
                retention_floor: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
                  ),
                ),
                searched_from: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
                  ),
                ),
                searched_to: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
                  ),
                ),
              }),
            ),
            v.description('Cursor information for pagination.'),
          ),
        ),
      }),
    ),
  getLogsEventTimeAndId: oc
    .route({
      method: 'GET',
      path: '/logs/{event_time_and_id}',
      tags: ['Logs'],
      summary: 'Retrieve a single log',
      description:
        'Returns a single log entry by its composite key ({event_time_ms}:{event_id}).\nUnlike the list endpoint, this returns the full payload for the event.',
      successDescription: 'A single log entry with full payload.',
    })
    .input(
      v.object({
        event_time_and_id: v.pipe(
          v.string(),
          v.metadata({ examples: ['1776207110588:019d8e31-a1bc-7e07-9347-0fd20b25c475'] }),
        ),
      }),
    )
    .output(LogWithPayloadSchema),
  postAdminPortalLinkTokens: oc
    .route({
      method: 'POST',
      path: '/admin_portal_link_tokens',
      tags: ['Admin Portal Link Tokens'],
      summary: 'Create an Admin Portal Link Token',
      successStatus: 201,
      successDescription: '201 Created',
    })
    .input(
      v.strictObject({
        organization_id: v.optional(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
        it_contact_id: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        scopes: v.optional(v.array(v.pipe(v.string(), v.minCodePoints(1)))),
        seconds_until_expiration: v.optional(
          v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(86400)),
          3600,
        ),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('admin_portal_link_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
        ),
        admin_portal_link_id: v.pipe(
          v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
          v.description('The origin-level admin_portal_link this token was issued for.'),
          v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
        ),
        instance_id: v.pipe(
          v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
          v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        organization_id: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
          v.description('Optional. Present only when the link is scoped to an existing org.'),
          v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        it_contact_id: v.pipe(
          v.nullable(v.string()),
          v.description('Optional opaque reference to the IT contact associated with this link.'),
          v.metadata({ examples: ['usr_abc123'] }),
        ),
        scopes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Caller-provided scopes for this token.'),
          v.metadata({ examples: [['admin_portal:read']] }),
        ),
        token: v.pipe(
          v.string(),
          v.description(
            'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
          ),
          v.metadata({ examples: ['aplt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
  postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke: oc
    .route({
      method: 'POST',
      path: '/admin_portal_link_tokens/{adminPortalLinkTokenID}/revoke',
      tags: ['Admin Portal Link Tokens'],
      summary: 'Revoke an Admin Portal Link Token',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        adminPortalLinkTokenID: v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
        revocation_reason: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('admin_portal_link_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^aplt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['aplt_3beecc9c60adb5f9b850e91a83beecc9'] }),
        ),
        admin_portal_link_id: v.pipe(
          v.pipe(v.string(), v.regex(/^apl_\w{27}$/)),
          v.description('The origin-level admin_portal_link this token was issued for.'),
          v.metadata({ examples: ['apl_3beecc9c60adb5f9b850e91a8d2'] }),
        ),
        instance_id: v.pipe(
          v.pipe(v.string(), v.regex(/^ins_\w{27}$/)),
          v.metadata({ examples: ['ins_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        organization_id: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^org_\w{27}$/))),
          v.description('Optional. Present only when the link is scoped to an existing org.'),
          v.metadata({ examples: ['org_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        it_contact_id: v.pipe(
          v.nullable(v.string()),
          v.description('Optional opaque reference to the IT contact associated with this link.'),
          v.metadata({ examples: ['usr_abc123'] }),
        ),
        scopes: v.pipe(
          v.nullable(v.array(v.string())),
          v.description('Caller-provided scopes for this token.'),
          v.metadata({ examples: [['admin_portal:read']] }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds.'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
  getApiKeys: oc
    .route({
      method: 'GET',
      path: '/api_keys',
      tags: ['API Keys'],
      summary: 'Get API Keys',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        type: v.optional(v.optional(v.pipe(v.string(), v.minCodePoints(3)), 'api_key')),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        include_invalid: v.optional(v.optional(v.picklist(['true', 'false']), 'false')),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                  ),
                ),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
        query: v.optional(v.string()),
      }),
    )
    .output(
      v.object({
        data: v.array(
          v.strictObject({
            object: v.literal('api_key'),
            id: v.pipe(
              v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
              v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
            ),
            type: v.pipe(
              v.pipe(v.string(), v.minCodePoints(3)),
              v.metadata({ examples: ['api_key'] }),
            ),
            subject: v.pipe(
              v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
              v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
            description: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
                v.metadata({ examples: ['This is my API Key'] }),
              ),
            ),
            claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
            scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
            revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            revocation_reason: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['Revoked by user'] }),
            ),
            expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            expiration: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the API key will expire, in milliseconds'),
              v.metadata({ examples: [1716883200] }),
            ),
            created_by: v.pipe(
              v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
              v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            ),
            last_used_at: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the API key was last used, in milliseconds'),
              v.metadata({ examples: [1716883200] }),
            ),
            created_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the API key was created, in milliseconds'),
              v.metadata({ examples: [1716883200] }),
            ),
            updated_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the API key was last updated, in milliseconds'),
              v.metadata({ examples: [1716883200] }),
            ),
          }),
        ),
        total_count: v.number(),
      }),
    ),
  postApiKeys: oc
    .route({
      method: 'POST',
      path: '/api_keys',
      tags: ['API Keys'],
      summary: 'Create an API Key',
      successDescription: '200 OK',
    })
    .input(
      v.strictObject({
        type: v.optional(v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(25)), 'api_key'),
        name: v.pipe(v.string(), v.regex(/^(\S(.*\S)?)?$/), v.minCodePoints(3)),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        subject: v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/)),
        claims: v.optional(v.nullable(v.any())),
        scopes: v.optional(v.array(v.string()), []),
        created_by: v.optional(v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/)))),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        secret: v.pipe(
          v.string(),
          v.metadata({ examples: ['ak_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
  getApiKeysApiKeyID: oc
    .route({
      method: 'GET',
      path: '/api_keys/{apiKeyID}',
      tags: ['API Keys'],
      summary: 'Get an API Key by ID',
      successDescription: '200 OK',
    })
    .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
    .output(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
  deleteApiKeysApiKeyID: oc
    .route({
      method: 'DELETE',
      path: '/api_keys/{apiKeyID}',
      tags: ['API Keys'],
      summary: 'Delete an API Key',
      successDescription: '200 OK',
    })
    .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
    .output(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] })),
        object: v.literal('api_key'),
        deleted: v.literal(true),
      }),
    ),
  patchApiKeysApiKeyID: oc
    .route({
      method: 'PATCH',
      path: '/api_keys/{apiKeyID}',
      tags: ['API Keys'],
      summary: 'Update an API Key',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        claims: v.optional(v.nullable(v.any())),
        scopes: v.optional(v.array(v.string())),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(255)))),
        subject: v.optional(v.pipe(v.string(), v.regex(/^(user|org|mch|scim)_\w{27}$/))),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
  getApiKeysApiKeyIDSecret: oc
    .route({
      method: 'GET',
      path: '/api_keys/{apiKeyID}/secret',
      tags: ['API Keys'],
      summary: 'Get an API Key Secret',
      successDescription: '200 OK',
    })
    .input(v.object({ apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)) }))
    .output(v.object({ secret: v.string() })),
  postApiKeysApiKeyIDRevoke: oc
    .route({
      method: 'POST',
      path: '/api_keys/{apiKeyID}/revoke',
      tags: ['API Keys'],
      summary: 'Revoke an API Key',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        apiKeyID: v.pipe(v.string(), v.regex(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        revocation_reason: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
  postApiKeysVerify: oc
    .route({
      method: 'POST',
      path: '/api_keys/verify',
      tags: ['API Keys'],
      summary: 'Verify an API Key',
      successDescription: '200 OK',
    })
    .input(v.strictObject({ secret: v.string() }))
    .output(
      v.strictObject({
        object: v.literal('api_key'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^ak_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['ak_3beecc9c60adb5f9b850e91a8ee1e992'] }),
        ),
        type: v.pipe(v.pipe(v.string(), v.minCodePoints(3)), v.metadata({ examples: ['api_key'] })),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^(user|org|mch)_\w{27}$/)),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['MY_SERVICE_API_KEY'] })),
        description: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.metadata({ examples: ['This is my API Key'] }),
          ),
        ),
        claims: v.pipe(v.nullable(v.any()), v.metadata({ examples: [{ foo: 'bar' }] })),
        scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key will expire, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_by: v.pipe(
          v.nullable(v.pipe(v.string(), v.regex(/^user_\w{27}$/))),
          v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the API key was last used, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was created, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the API key was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200] }),
        ),
      }),
    ),
  getM2mTokens: oc
    .route({
      method: 'GET',
      path: '/m2m_tokens',
      tags: ['M2M Tokens'],
      summary: 'Get M2M Tokens',
      description:
        'Fetches M2M tokens for a specific machine.\n\nOnly tokens created with the opaque token format are returned by this endpoint. JWT-format M2M tokens are stateless and are not stored.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When fetching M2M tokens with a Machine Secret Key, only tokens associated with the authenticated machine can be retrieved.\n- When fetching M2M tokens with a Clerk Secret Key, tokens for any machine in the instance can be retrieved.',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        subject: v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
        revoked: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            'false',
          ),
        ),
        expired: v.optional(
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              ),
            ),
            'false',
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number', minimum: 1, maximum: 100 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
                v.minValue(1),
                v.maxValue(100),
              ),
              '10',
            ),
            v.metadata({ default: 10 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.unknown(),
                v.transform((input) => (input === 'null' ? null : input)),
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                    v.metadata({ type: 'number', minimum: 0 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.finite(),
                    v.minValue(0),
                  ),
                ),
              ),
              '0',
            ),
            v.metadata({ default: 0 }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        m2m_tokens: v.array(
          v.strictObject({
            object: v.literal('machine_to_machine_token'),
            id: v.pipe(
              v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
              v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
            ),
            subject: v.pipe(
              v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
              v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
            ),
            claims: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
              ),
            ),
            scopes: v.pipe(
              v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
              v.metadata({
                examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
              }),
            ),
            revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            revocation_reason: v.pipe(
              v.nullable(v.string()),
              v.metadata({ examples: ['Revoked by user'] }),
            ),
            expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            expiration: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the token will expire, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            last_used_at: v.pipe(
              v.nullable(v.number()),
              v.description('The timestamp for when the token was last used, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            created_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the token was created, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
            updated_at: v.pipe(
              v.number(),
              v.description('The timestamp for when the token was last updated, in milliseconds'),
              v.metadata({ examples: [1716883200000] }),
            ),
          }),
        ),
        total_count: v.number(),
      }),
    ),
  postM2mTokens: oc
    .route({
      method: 'POST',
      path: '/m2m_tokens',
      tags: ['M2M Tokens'],
      summary: 'Create a M2M Token',
      description: 'Creates a new M2M Token. Must be authenticated via a Machine Secret Key.',
      successStatus: 201,
      successDescription: '201 Created',
    })
    .input(
      v.strictObject({
        token_format: v.optional(v.picklist(['opaque', 'jwt']), 'opaque'),
        seconds_until_expiration: v.optional(
          v.nullable(v.pipe(v.number(), v.gtValue(0), v.maxValue(2147483647))),
        ),
        claims: v.optional(v.nullable(v.any())),
        min_remaining_ttl_seconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0)),
            v.description(
              "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
            ),
            v.metadata({ examples: [240] }),
          ),
        ),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        token: v.pipe(
          v.string(),
          v.metadata({ examples: ['mt_XXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX'] }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
  postM2mTokensM2mTokenIdRevoke: oc
    .route({
      method: 'POST',
      path: '/m2m_tokens/{m2m_token_id}/revoke',
      tags: ['M2M Tokens'],
      summary: 'Revoke a M2M Token',
      description:
        'Revokes a M2M Token.\n\nThis endpoint only revokes stored opaque-format M2M tokens. JWT-format M2M tokens are stateless and cannot be revoked.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When revoking a M2M Token with a Machine Secret Key, the token must managed by the Machine associated with the Machine Secret Key.\n- When revoking a M2M Token with a Clerk Secret Key, any token on the Instance can be revoked.',
      successDescription: '200 OK',
    })
    .input(
      v.object({
        m2m_token_id: v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
        revocation_reason: v.optional(v.nullable(v.string())),
      }),
    )
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
  postM2mTokensVerify: oc
    .route({
      method: 'POST',
      path: '/m2m_tokens/verify',
      tags: ['M2M Tokens'],
      summary: 'Verify a M2M Token',
      description:
        'Verifies a M2M Token.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When verifying a M2M Token with a Machine Secret Key, the token must be granted access to the Machine associated with the Machine Secret Key.\n- When verifying a M2M Token with a Clerk Secret Key, any token on the Instance can be verified.',
      successDescription: '200 OK',
    })
    .input(v.strictObject({ token: v.string() }))
    .output(
      v.strictObject({
        object: v.literal('machine_to_machine_token'),
        id: v.pipe(
          v.pipe(v.string(), v.regex(/^mt_[0-9A-Fa-f]{32}$/)),
          v.metadata({ examples: ['mt_f7f0ba8c3b4843ce7d85fcdd5e71853e'] }),
        ),
        subject: v.pipe(
          v.pipe(v.string(), v.regex(/^mch_\w{27}$/)),
          v.metadata({ examples: ['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
        ),
        claims: v.optional(
          v.pipe(
            v.nullable(v.any()),
            v.metadata({ examples: [{ important_metadata: 'Some useful data' }] }),
          ),
        ),
        scopes: v.pipe(
          v.optional(v.array(v.pipe(v.string(), v.regex(/^mch_\w{27}$/))), []),
          v.metadata({
            examples: [['mch_2xhFjEI5X2qWRvtV13BzSj8H6Dk', 'mch_2yGkLpQ7Y3rXSwtU24CzTk9I7Em']],
          }),
        ),
        revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        revocation_reason: v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['Revoked by user'] }),
        ),
        expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        expiration: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token will expire, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        last_used_at: v.pipe(
          v.nullable(v.number()),
          v.description('The timestamp for when the token was last used, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        created_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was created, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
        updated_at: v.pipe(
          v.number(),
          v.description('The timestamp for when the token was last updated, in milliseconds'),
          v.metadata({ examples: [1716883200000] }),
        ),
      }),
    ),
  postOauthApplicationsAccessTokensVerify: oc
    .route({
      method: 'POST',
      path: '/oauth_applications/access_tokens/verify',
      tags: ['OAuth Access Tokens'],
      summary: 'Verify an OAuth Access Token',
      successDescription: '200 OK',
    })
    .input(
      v.partial(
        v.object({
          access_token: v.pipe(
            v.string(),
            v.description('The access token to verify.'),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'] }),
          ),
          secret: v.pipe(
            v.string(),
            v.description(
              'The access token to verify. This is deprecated, use `access_token` instead.',
            ),
            v.metadata({ examples: ['XXXXXXXXXXXXXX'], deprecated: true }),
          ),
        }),
      ),
    )
    .output(
      v.union([
        v.strictObject({
          object: v.pipe(
            v.literal('clerk_idp_oauth_access_token'),
            v.metadata({ examples: ['clerk_idp_oauth_access_token'] }),
          ),
          id: v.pipe(
            v.pipe(v.string(), v.regex(/^oat_[0-9A-Fa-f]{32}$/)),
            v.metadata({ examples: ['oat_0ef5a7a33d87ed87ee7954c845d80450'] }),
          ),
          client_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['client_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          subject: v.pipe(
            v.pipe(v.string(), v.regex(/^user_\w{27}$/)),
            v.metadata({ examples: ['user_2xhFjEI5X2qWRvtV13BzSj8H6Dk'] }),
          ),
          scopes: v.pipe(v.array(v.string()), v.metadata({ examples: [['read', 'write']] })),
          aud: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description('The audiences of the access token. Omitted when no audience is set.'),
              v.metadata({ examples: [['https://api.example.com']] }),
            ),
          ),
          act: v.optional(
            v.pipe(
              v.object({
                iss: v.optional(v.string()),
                sub: v.string(),
                act: v.optional(v.object({ iss: v.optional(v.string()), sub: v.string() })),
              }),
              v.description(
                'The actor chain of an access token issued by an OAuth 2.0 Token Exchange (RFC 8693 section 4.1). Omitted for other access tokens.',
              ),
              v.metadata({
                examples: [
                  {
                    iss: 'https://clerk.example.com',
                    sub: 'client_2xhFjEI5X2qWRvtV13BzSj8H6Dk',
                    act: {
                      iss: 'https://clerk.example.com',
                      sub: 'client_3yiGkFJ6Y3rXSwuW24CaTk9I7El',
                    },
                  },
                ],
              }),
            ),
          ),
          org_id: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'The default organization of the grant. Omitted when the grant has none.',
              ),
            ),
          ),
          granted_orgs: v.optional(
            v.pipe(
              v.array(v.object({ id: v.pipe(v.string(), v.minCodePoints(1)), name: v.string() })),
              v.description(
                'The organizations the user granted in one consent, default first. Present only when two or more were granted.',
              ),
            ),
          ),
          revoked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          revocation_reason: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Revoked by user'] }),
          ),
          expired: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
          expiration: v.pipe(v.nullable(v.number()), v.metadata({ examples: [1716883200] })),
          created_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
          updated_at: v.pipe(v.number(), v.metadata({ examples: [1716883200] })),
        }),
        v.strictObject({
          active: v.pipe(
            v.literal(false),
            v.description('Indicates that a JWT access token is not active (expired)'),
            v.metadata({ examples: [false] }),
          ),
        }),
      ]),
    ),
}
