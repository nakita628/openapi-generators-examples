import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  BatchPatchIdentitiesResponseSchema,
  CourierMessageStatusSchema,
  CreateFedcmFlowResponseSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  DeleteMySessionsCountSchema,
  FlowErrorSchema,
  IdentitySchema,
  IdentitySchemaSchema,
  IdentitySchemasSchema,
  IdentityWithCredentialsSchema,
  LoginFlowSchema,
  LogoutFlowSchema,
  ManageSessionsBodySchema,
  ManageSessionsResponseSchema,
  MessageSchema,
  PatchIdentitiesBodySchema,
  PerformNativeLogoutBodySchema,
  RecoveryCodeForIdentitySchema,
  RecoveryFlowSchema,
  RecoveryLinkForIdentitySchema,
  RegistrationFlowSchema,
  SessionSchema,
  SettingsFlowSchema,
  SuccessfulNativeLoginSchema,
  SuccessfulNativeRegistrationSchema,
  UpdateFedcmFlowBodySchema,
  VerificationFlowSchema,
  WebAuthnJavaScriptSchema,
} from './components'

export const contract = {
  getWellKnownChangePassword: oc.route({
    method: 'GET',
    path: '/.well-known/change-password',
    tags: ['frontend'],
    summary: 'Change Password URL',
    description:
      'This endpoint implements the W3C "change password URL" well-known location by\nredirecting the browser to the configured settings UI. Password managers follow\nthis redirect to take users straight to the page where they can change their\npassword.',
  }),
  getWellKnownOryWebauthnJs: oc
    .route({
      method: 'GET',
      path: '/.well-known/ory/webauthn.js',
      tags: ['frontend'],
      summary: 'Get WebAuthn JavaScript',
      description:
        'This endpoint provides JavaScript which is needed in order to perform WebAuthn login and registration.\n\nIf you are building a JavaScript Browser App (e.g. in ReactJS or AngularJS) you will need to load this file:\n\n```html\n<script src="https://public-kratos.example.org/.well-known/ory/webauthn.js" type="script" async />\n```\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'webAuthnJavaScript',
    })
    .output(WebAuthnJavaScriptSchema),
  getAdminCourierMessages: oc
    .route({
      method: 'GET',
      path: '/admin/courier/messages',
      tags: ['courier'],
      summary: 'List Messages',
      description: 'Lists all messages by given status and recipient.',
      successDescription: 'Paginated Courier Message List Response',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        status: v.optional(CourierMessageStatusSchema),
        recipient: v.optional(v.string()),
      }),
    )
    .output(v.array(MessageSchema)),
  getAdminCourierMessagesId: oc
    .route({
      method: 'GET',
      path: '/admin/courier/messages/{id}',
      tags: ['courier'],
      summary: 'Get a Message',
      description: 'Gets a specific messages by the given ID.',
      successDescription: 'message',
    })
    .input(v.object({ id: v.string() }))
    .output(MessageSchema),
  getAdminIdentities: oc
    .route({
      method: 'GET',
      path: '/admin/identities',
      tags: ['identity'],
      summary: 'List Identities',
      description:
        'Lists all [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model) in the system. Note: filters cannot be combined.',
      successDescription: 'Paginated Identity List Response',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(500n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        consistency: v.optional(v.picklist(['', 'strong', 'eventual'])),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        credentials_identifier: v.optional(v.string()),
        preview_credentials_identifier_similar: v.optional(v.string()),
        include_credential: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        organization_id: v.optional(v.string()),
      }),
    )
    .output(v.array(IdentitySchema)),
  postAdminIdentities: oc
    .route({
      method: 'POST',
      path: '/admin/identities',
      tags: ['identity'],
      summary: 'Create an Identity',
      description:
        'Create an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model).  This endpoint can also be used to\n[import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities)\nfor instance passwords, social sign in configurations, or multifactor methods.',
      successStatus: 201,
      successDescription: 'identity',
    })
    .input(CreateIdentityBodySchema)
    .output(IdentitySchema),
  patchAdminIdentities: oc
    .route({
      method: 'PATCH',
      path: '/admin/identities',
      tags: ['identity'],
      summary: 'Create multiple identities',
      description:
        'Creates multiple [identities](https://www.ory.com/docs/kratos/concepts/identity-user-model).\n\nYou can also use this endpoint to [import credentials](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities),\nincluding passwords, social sign-in settings, and multi-factor authentication methods.\n\nIf the patch includes hashed passwords you can import up to 1,000 identities per request.\n\nIf the patch includes at least one plaintext password you can import up to 200 identities per request.\n\nAvoid importing large batches with plaintext passwords. They can cause timeouts as the passwords need to be hashed before they are stored.\n\nIf at least one identity is imported successfully, the response status is 200 OK.\nIf all imports fail, the response is one of the following 4xx errors:\n400 Bad Request: The request payload is invalid or improperly formatted.\n409 Conflict: Duplicate identities or conflicting data were detected.\n\nIf you get a 504 Gateway Timeout:\nReduce the batch size\nAvoid duplicate identities\nPre-hash passwords with BCrypt\n\nIf the issue persists, contact support.',
      successDescription: 'batchPatchIdentitiesResponse',
    })
    .input(PatchIdentitiesBodySchema)
    .output(BatchPatchIdentitiesResponseSchema),
  getAdminIdentitiesByExternalExternalID: oc
    .route({
      method: 'GET',
      path: '/admin/identities/by/external/{externalID}',
      tags: ['identity'],
      summary: 'Get an Identity by its External ID',
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its external ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      successDescription: 'identity',
    })
    .input(
      v.object({
        externalID: v.string(),
        include_credential: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          ),
        ),
      }),
    )
    .output(IdentitySchema),
  getAdminIdentitiesId: oc
    .route({
      method: 'GET',
      path: '/admin/identities/{id}',
      tags: ['identity'],
      summary: 'Get an Identity',
      description:
        'Return an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) by its ID. You can optionally\ninclude credentials (e.g. social sign in connections) in the response by using the `include_credential` query parameter.',
      successDescription: 'identity',
    })
    .input(
      v.object({
        id: v.string(),
        include_credential: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'password',
                'oidc',
                'totp',
                'lookup_secret',
                'webauthn',
                'code',
                'passkey',
                'profile',
                'saml',
                'deviceauthn',
                'identifier_first',
                'link_recovery',
                'code_recovery',
              ]),
            ),
          ),
        ),
      }),
    )
    .output(IdentitySchema),
  putAdminIdentitiesId: oc
    .route({
      method: 'PUT',
      path: '/admin/identities/{id}',
      tags: ['identity'],
      summary: 'Update an Identity',
      description:
        'This endpoint updates an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model). The full identity\npayload (except credentials) is expected.\n\nIt is possible to update the identity\'s credentials as well. Using this operation, credentials will not be overwritten\nbut instead added to the list. For example, if a user has a social sign in connection set up, updating the credentials\nwill keep the social sign in connection and add the new credentials to the list. This prevents accidentally overwriting\ncredentials and locking out users. A complete view of all credential types is here:\n\n`password`: The existing password credential will be completely replaced with the new configuration. You can provide either a hashed password, a plaintext password (which will be hashed), or enable the password migration hook.\n`oidc`, `saml`: The existing OIDC and SAML credentials will be kept and the new credentials will be added to the list.\n`totp`: The existing TOTP credentials will be replaced with the new configuration.\n`lookup_secret`: The existing Lookup Secret codes will be kept and the new codes will be added to the list.\n`webauthn`, `passkey`: The existing credentials are preserved, new credentials are added, and credentials with matching IDs are updated with new values. If a new `user_handle` is provided, it\'s added to the identity\'s identifiers list while preserving previous user handles.\n`code`: To import code credentials, configure your identity schema to use one of the identity traits as an identifier source (`{"ory.sh/kratos":{"code":{"identifier":true", "via":"email"}}}`).',
      successDescription: 'identity',
    })
    .input(
      v.object({
        id: v.string(),
        credentials: v.optional(IdentityWithCredentialsSchema),
        external_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
            ),
          ),
        ),
        metadata_admin: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
            ),
          ),
        ),
        metadata_public: v.optional(
          v.pipe(
            v.any(),
            v.description(
              'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
            ),
          ),
        ),
        region: v.optional(
          v.pipe(
            v.picklist([
              'eu-central',
              'asia-northeast',
              'us-east',
              'us-west',
              'eu',
              'asia',
              'us',
              'global',
            ]),
            v.description(
              'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
            ),
          ),
        ),
        schema_id: v.pipe(
          v.string(),
          v.description(
            "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
          ),
        ),
        state: v.pipe(
          v.picklist(['active', 'inactive']),
          v.description(
            "State is the identity's state.\nactive StateActive\ninactive StateInactive",
          ),
        ),
        traits: v.pipe(
          v.object({}),
          v.description(
            "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
          ),
        ),
      }),
    )
    .output(IdentitySchema),
  deleteAdminIdentitiesId: oc
    .route({
      method: 'DELETE',
      path: '/admin/identities/{id}',
      tags: ['identity'],
      summary: 'Delete an Identity',
      description:
        'Calling this endpoint irrecoverably and permanently deletes the [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) given its ID. This action can not be undone.\nThis endpoint returns 204 when the identity was deleted or 404 if the identity was not found.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ id: v.string() })),
  patchAdminIdentitiesId: oc
    .route({
      method: 'PATCH',
      path: '/admin/identities/{id}',
      tags: ['identity'],
      summary: 'Patch an Identity',
      description:
        "Partially updates an [identity's](https://www.ory.com/docs/kratos/concepts/identity-user-model) field using [JSON Patch](https://jsonpatch.com/).\nThe fields `id`, `stateChangedAt` and `credentials` can not be updated using this method.",
      successDescription: 'identity',
    })
    .input(v.object({ id: v.string() }))
    .output(IdentitySchema),
  deleteAdminIdentitiesIdCredentialsType: oc
    .route({
      method: 'DELETE',
      path: '/admin/identities/{id}/credentials/{type}',
      tags: ['identity'],
      summary: 'Delete a credential for a specific identity',
      description:
        'Delete an [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) credential by its type.\nYou cannot delete passkeys or code auth credentials through this API.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(
      v.object({
        id: v.string(),
        type: v.picklist([
          'password',
          'oidc',
          'totp',
          'lookup_secret',
          'webauthn',
          'code',
          'passkey',
          'profile',
          'saml',
          'deviceauthn',
          'identifier_first',
          'link_recovery',
          'code_recovery',
        ]),
        identifier: v.optional(v.string()),
      }),
    ),
  getAdminIdentitiesIdSessions: oc
    .route({
      method: 'GET',
      path: '/admin/identities/{id}/sessions',
      tags: ['identity'],
      summary: "List an Identity's Sessions",
      description: 'This endpoint returns all sessions that belong to the given Identity.',
      successDescription: 'List Identity Sessions Response',
    })
    .input(
      v.object({
        id: v.string(),
        per_page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(500n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(SessionSchema)),
  deleteAdminIdentitiesIdSessions: oc
    .route({
      method: 'DELETE',
      path: '/admin/identities/{id}/sessions',
      tags: ['identity'],
      summary: "Delete & Invalidate an Identity's Sessions",
      description:
        'Calling this endpoint irrecoverably and permanently deletes and invalidates all sessions that belong to the given Identity.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ id: v.string() })),
  postAdminRecoveryCode: oc
    .route({
      method: 'POST',
      path: '/admin/recovery/code',
      tags: ['identity'],
      summary: 'Create a Recovery Code',
      description:
        'This endpoint creates a recovery code which should be given to the user in order for them to recover\n(or activate) their account.',
      successStatus: 201,
      successDescription: 'recoveryCodeForIdentity',
    })
    .input(CreateRecoveryCodeForIdentityBodySchema)
    .output(RecoveryCodeForIdentitySchema),
  postAdminRecoveryLink: oc
    .route({
      method: 'POST',
      path: '/admin/recovery/link',
      tags: ['identity'],
      summary: 'Create a Recovery Link',
      description:
        'This endpoint creates a recovery link which should be given to the user in order for them to recover\n(or activate) their account.',
      successDescription: 'recoveryLinkForIdentity',
    })
    .input(
      v.object({
        return_to: v.optional(v.string()),
        expires_in: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)),
            v.description(
              'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
            ),
          ),
        ),
        identity_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description("Identity to Recover\n\nThe identity's ID you wish to recover."),
        ),
      }),
    )
    .output(RecoveryLinkForIdentitySchema),
  getAdminSessions: oc
    .route({
      method: 'GET',
      path: '/admin/sessions',
      tags: ['identity'],
      summary: 'List All Sessions',
      description: 'Listing all sessions that exist.',
      successDescription:
        'Session List Response\n\nThe response given when listing sessions in an administrative context.',
    })
    .input(
      v.object({
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
        active: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['identity', 'devices'])),
          ),
        ),
      }),
    )
    .output(v.array(SessionSchema)),
  postAdminSessions: oc
    .route({
      method: 'POST',
      path: '/admin/sessions',
      tags: ['identity'],
      summary: 'Manage sessions in bulk',
      description:
        'Disable or delete sessions for a list of identities or a list of sessions in\na single call. The `action` field selects the operation:\n\n`disable` — deactivate matching sessions (sets `active = false`, preserves\naudit data).\n`delete` — permanently delete matching sessions.\n\nExactly one of `identities` or `sessions` must be provided. To scope the\noperation to every session in the network, pass `identities: ["*"]`; the\nwildcard is not accepted in the `sessions` field. Up to 500 explicit IDs\nare accepted per call.\n\nAll requests return `200 OK` with `{processed, more}`. `processed` reports\nhow many rows the call affected; for `disable` it counts only sessions\nthat were active before the call. `more` is `true` only when a wildcard\nrequest reached the per-call batch limit and additional rows may remain;\ncallers drain the network by re-issuing the same request while `more` is\n`true`. Explicit-IDs requests always return `more: false`.',
      successDescription: 'manageSessionsResponse',
    })
    .input(ManageSessionsBodySchema)
    .output(ManageSessionsResponseSchema),
  getAdminSessionsId: oc
    .route({
      method: 'GET',
      path: '/admin/sessions/{id}',
      tags: ['identity'],
      summary: 'Get Session',
      description:
        'This endpoint is useful for:\n\nGetting a session object with all specified expandables that exist in an administrative context.',
      successDescription: 'session',
    })
    .input(
      v.object({
        id: v.string(),
        expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['identity', 'devices'])),
          ),
        ),
      }),
    )
    .output(SessionSchema),
  deleteAdminSessionsId: oc
    .route({
      method: 'DELETE',
      path: '/admin/sessions/{id}',
      tags: ['identity'],
      summary: 'Deactivate a Session',
      description:
        'Calling this endpoint deactivates the specified session. Session data is not deleted.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ id: v.string() })),
  patchAdminSessionsIdExtend: oc
    .route({
      method: 'PATCH',
      path: '/admin/sessions/{id}/extend',
      tags: ['identity'],
      summary: 'Extend a Session',
      description:
        'Calling this endpoint extends the given session ID. If `session.earliest_possible_extend` is set it\nwill only extend the session after the specified time has passed.\n\nThis endpoint returns per default a 204 No Content response on success. Older Ory Network projects may\nreturn a 200 OK response with the session in the body. Returning the session as part of the response\nwill be deprecated in the future and should not be relied upon.\n\nThis endpoint ignores consecutive requests to extend the same session and returns a 404 error in those\nscenarios. This endpoint also returns 404 errors if the session does not exist.\n\nRetrieve the session ID from the `/sessions/whoami` endpoint / `toSession` SDK method.',
      successDescription: 'session',
    })
    .input(v.object({ id: v.string() }))
    .output(SessionSchema),
  postAdminTestLoginFlows: oc
    .route({
      method: 'POST',
      path: '/admin/test-login-flows',
      tags: ['identity'],
      summary: 'Create a test OIDC login flow',
      description:
        "Creates a dry-run OIDC test login flow pre-scoped to one provider. The\nreturned flow carries a single-submit UI and a CSRF bearer token. No\nidentity is persisted and no session is issued when the flow completes;\nthe captured debug data is returned in the flow's test_context.",
      successStatus: 201,
      successDescription: 'loginFlow',
    })
    .input(CreateTestLoginFlowBodySchema)
    .output(LoginFlowSchema),
  getHealthAlive: oc
    .route({
      method: 'GET',
      path: '/health/alive',
      tags: ['metadata'],
      summary: 'Check HTTP Server Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Kratos is accepting incoming\nHTTP requests. This status does currently not include checks whether the database connection is working.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Kratos is ready to accept connections.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getHealthReady: oc
    .route({
      method: 'GET',
      path: '/health/ready',
      tags: ['metadata'],
      summary: 'Check HTTP Server and Database Status',
      description:
        'This endpoint returns a HTTP 200 status code when Ory Kratos is up running and the environment dependencies (e.g.\nthe database) are responsive as well.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of Ory Kratos, the health status will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Ory Kratos is ready to accept requests.',
    })
    .output(v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) })),
  getSchemas: oc
    .route({
      method: 'GET',
      path: '/schemas',
      tags: ['identity'],
      summary: 'Get all Identity Schemas',
      description: 'Returns a list of all identity schemas currently in use.',
      successDescription: 'List Identity JSON Schemas Response',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(500n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(IdentitySchemasSchema),
  getSchemasId: oc
    .route({
      method: 'GET',
      path: '/schemas/{id}',
      tags: ['identity'],
      summary: 'Get Identity JSON Schema',
      description: 'Return a specific identity schema.',
      successDescription: 'identitySchema',
    })
    .input(v.object({ id: v.string() }))
    .output(IdentitySchemaSchema),
  getSelfServiceErrors: oc
    .route({
      method: 'GET',
      path: '/self-service/errors',
      tags: ['frontend'],
      summary: 'Get User-Flow Errors',
      description:
        'This endpoint returns the error associated with a user-facing self service errors.\n\nThis endpoint supports stub values to help you implement the error UI:\n\n`?id=stub:500` - returns a stub 500 (Internal Server Error) error.\n\nMore information can be found at [Ory Kratos User User Facing Error Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-facing-errors).',
      successDescription: 'flowError',
    })
    .input(v.object({ id: v.string() }))
    .output(FlowErrorSchema),
  getSelfServiceFedCmParameters: oc
    .route({
      method: 'GET',
      path: '/self-service/fed-cm/parameters',
      tags: ['frontend'],
      summary: 'Get FedCM Parameters',
      description:
        'This endpoint returns a list of all available FedCM providers. It is only supported on the Ory Network.',
      successDescription: 'createFedcmFlowResponse',
    })
    .output(CreateFedcmFlowResponseSchema),
  postSelfServiceFedCmToken: oc
    .route({
      method: 'POST',
      path: '/self-service/fed-cm/token',
      tags: ['frontend'],
      summary: 'Submit a FedCM token',
      description:
        'Use this endpoint to submit a token from a FedCM provider through\n`navigator.credentials.get` and log the user in. The parameters from\n`navigator.credentials.get` must have come from `GET\nself-service/fed-cm/parameters`.',
      successDescription: 'successfulNativeLogin',
    })
    .input(UpdateFedcmFlowBodySchema)
    .output(SuccessfulNativeLoginSchema),
  postSelfServiceLogin: oc
    .route({
      method: 'POST',
      path: '/self-service/login',
      tags: ['frontend'],
      summary: 'Submit a Login Flow',
      description:
        'Use this endpoint to complete a login flow. This endpoint\nbehaves differently for API and browser flows.\n\nAPI flows expect `application/json` to be sent in the body and responds with\nHTTP 200 and a application/json body with the session token on success;\nHTTP 410 if the original flow expired with the appropriate error messages set and optionally a `use_flow_id` parameter in the body;\nHTTP 400 on form validation errors.\n\nBrowser flows expect a Content-Type of `application/x-www-form-urlencoded` or `application/json` to be sent in the body and respond with\na HTTP 303 redirect to the post/after login URL or the `return_to` value if it was set and if the login succeeded;\na HTTP 303 redirect to the login UI URL with the flow ID containing the validation errors otherwise.\n\nBrowser flows with an accept header of `application/json` will not redirect but instead respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\n\nIf this endpoint is called with `Accept: application/json` in the header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'successfulNativeLogin',
    })
    .input(v.object({ flow: v.string() }))
    .output(SuccessfulNativeLoginSchema),
  getSelfServiceLoginApi: oc
    .route({
      method: 'GET',
      path: '/self-service/login/api',
      tags: ['frontend'],
      summary: 'Create Login Flow for Native Apps',
      description:
        'This endpoint initiates a login flow for native apps that do not use a browser, such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error\nwill be returned unless the URL query parameter `?refresh=true` is set.\n\nTo fetch an existing login flow call `/self-service/login/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks, including CSRF login attacks.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`session_aal1_required`: Multi-factor auth (e.g. 2fa) was requested but the user has no session yet.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'loginFlow',
    })
    .input(
      v.object({
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        aal: v.optional(v.string()),
        return_session_token_exchange_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        return_to: v.optional(v.string()),
        organization: v.optional(v.string()),
        via: v.optional(v.string()),
        identity_schema: v.optional(v.string()),
      }),
    )
    .output(LoginFlowSchema),
  getSelfServiceLoginBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/login/browser',
      tags: ['frontend'],
      summary: 'Create Login Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user login flow. This endpoint will set the appropriate\ncookies and anti-CSRF measures required for browser-based flows.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.login.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists already, the browser will be redirected to `urls.default_redirect_url` unless the query parameter\n`?refresh=true` was set.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`session_aal1_required`: Multi-factor auth (e.g. 2fa) was requested but the user has no session yet.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nThe optional query parameter login_challenge is set when using Kratos with\nHydra in an OAuth2 flow. See the oauth2_provider.url configuration\noption.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'loginFlow',
    })
    .input(
      v.object({
        refresh: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        aal: v.optional(v.string()),
        return_to: v.optional(v.string()),
        login_challenge: v.optional(v.string()),
        organization: v.optional(v.string()),
        via: v.optional(v.string()),
        identity_schema: v.optional(v.string()),
      }),
    )
    .output(LoginFlowSchema),
  getSelfServiceLoginFlows: oc
    .route({
      method: 'GET',
      path: '/self-service/login/flows',
      tags: ['frontend'],
      summary: 'Get Login Flow',
      description:
        "This endpoint returns a login flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/login', async function (req, res) {\nconst flow = await client.getLoginFlow(req.header('cookie'), req.query['flow'])\n\nres.render('login', flow)\n})\n```\n\nThis request may fail due to several reasons. The `error.id` can be one of:\n\n`session_already_available`: The user is already signed in.\n`self_service_flow_expired`: The flow is expired and you should request a new one.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      successDescription: 'loginFlow',
    })
    .input(v.object({ id: v.string() }))
    .output(LoginFlowSchema),
  deleteSelfServiceLoginTest: oc
    .route({
      method: 'DELETE',
      path: '/self-service/login/test',
      tags: ['frontend'],
      summary: 'Delete a test OIDC login flow',
      description:
        'Deletes a dry-run OIDC test login flow. A flow whose debug payload has\nbeen captured requires the HMAC cookie set by the OIDC callback; a flow\nstill in the initial choose-method state is deletable with just the flow\nID (it carries no PII, and the admin may want to abandon it).',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ id: v.string() })),
  getSelfServiceLogout: oc
    .route({
      method: 'GET',
      path: '/self-service/logout',
      tags: ['frontend'],
      summary: 'Update Logout Flow',
      description:
        'This endpoint logs out an identity in a self-service manner.\n\nIf the `Accept` HTTP header is not set to `application/json`, the browser will be redirected (HTTP 303 See Other)\nto the `return_to` parameter of the initial request or fall back to `urls.default_return_to`.\n\nIf the `Accept` HTTP header is set to `application/json`, a 204 No Content response\nwill be sent on successful logout instead.\n\nThis endpoint is NOT INTENDED for API clients and only works\nwith browsers (Chrome, Firefox, ...). For API clients you can\ncall the `/self-service/logout/api` URL directly with the Ory Session Token.\n\nMore information can be found at [Ory Kratos User Logout Documentation](https://www.ory.com/docs/next/kratos/self-service/flows/user-logout).',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ token: v.optional(v.string()), return_to: v.optional(v.string()) })),
  deleteSelfServiceLogoutApi: oc
    .route({
      method: 'DELETE',
      path: '/self-service/logout/api',
      tags: ['frontend'],
      summary: 'Perform Logout for Native Apps',
      description:
        'Use this endpoint to log out an identity using an Ory Session Token. If the Ory Session Token was successfully\nrevoked, the server returns a 204 No Content response. A 204 No Content response is also sent when\nthe Ory Session Token has been revoked already before.\n\nIf the Ory Session Token is malformed or does not exist a 403 Forbidden response will be returned.\n\nThis endpoint does not remove any HTTP\nCookies - use the Browser-Based Self-Service Logout Flow instead.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(PerformNativeLogoutBodySchema),
  getSelfServiceLogoutBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/logout/browser',
      tags: ['frontend'],
      summary: 'Create a Logout URL for Browsers',
      description:
        'This endpoint initializes a browser-based user logout flow and a URL which can be used to log out the user.\n\nThis endpoint is NOT INTENDED for API clients and only works\nwith browsers (Chrome, Firefox, ...). For API clients you can\ncall the `/self-service/logout/api` URL directly with the Ory Session Token.\n\nThe URL is only valid for the currently signed in user. If no user is signed in, this endpoint returns\na 401 error.\n\nWhen calling this endpoint from a backend, please ensure to properly forward the HTTP cookies.',
      successDescription: 'logoutFlow',
    })
    .input(v.object({ return_to: v.optional(v.string()) }))
    .output(LogoutFlowSchema),
  postSelfServiceRecovery: oc
    .route({
      method: 'POST',
      path: '/self-service/recovery',
      tags: ['frontend'],
      summary: 'Update Recovery Flow',
      description:
        'Use this endpoint to update a recovery flow. This endpoint\nbehaves differently for API and browser flows and has several states:\n\n`choose_method` expects `flow` (in the URL query) and `email` (in the body) to be sent\nand works with API- and Browser-initiated flows.\nFor API clients and Browser clients with HTTP Header `Accept: application/json` it either returns a HTTP 200 OK when the form is valid and HTTP 400 OK when the form is invalid.\nand a HTTP 303 See Other redirect with a fresh recovery flow if the flow was otherwise invalid (e.g. expired).\nFor Browser clients without HTTP Header `Accept` or with `Accept: text/*` it returns a HTTP 303 See Other redirect to the Recovery UI URL with the Recovery Flow ID appended.\n`sent_email` is the success state after `choose_method` for the `link` method and allows the user to request another recovery email. It\nworks for both API and Browser-initiated flows and returns the same responses as the flow in `choose_method` state.\n`passed_challenge` expects a `token` to be sent in the URL query and given the nature of the flow ("sending a recovery link")\ndoes not have any API capabilities. The server responds with a HTTP 303 See Other redirect either to the Settings UI URL\n(if the link was valid) and instructs the user to update their password, or a redirect to the Recover UI URL with\na new Recovery Flow ID which contains an error message that the recovery link was invalid.\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      successDescription: 'recoveryFlow',
    })
    .input(v.object({ flow: v.string(), token: v.optional(v.string()) }))
    .output(RecoveryFlowSchema),
  getSelfServiceRecoveryApi: oc
    .route({
      method: 'GET',
      path: '/self-service/recovery/api',
      tags: ['frontend'],
      summary: 'Create Recovery Flow for Native Apps',
      description:
        'This endpoint initiates a recovery flow for API clients such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error.\n\nOn an existing recovery flow, use the `getRecoveryFlow` API endpoint.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      successDescription: 'recoveryFlow',
    })
    .output(RecoveryFlowSchema),
  getSelfServiceRecoveryBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/recovery/browser',
      tags: ['frontend'],
      summary: 'Create Recovery Flow for Browsers',
      description:
        'This endpoint initializes a browser-based account recovery flow. Once initialized, the browser will be redirected to\n`selfservice.flows.recovery.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists, the browser is returned to the configured return URL.\n\nIf this endpoint is called via an AJAX request, the response contains the recovery flow without any redirects\nor a 400 bad request error if the user is already authenticated.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).',
      successDescription: 'recoveryFlow',
    })
    .input(v.object({ return_to: v.optional(v.string()), skip_settings: v.optional(v.string()) }))
    .output(RecoveryFlowSchema),
  getSelfServiceRecoveryFlows: oc
    .route({
      method: 'GET',
      path: '/self-service/recovery/flows',
      tags: ['frontend'],
      summary: 'Get Recovery Flow',
      description:
        "This endpoint returns a recovery flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/recovery', async function (req, res) {\nconst flow = await client.getRecoveryFlow(req.header('Cookie'), req.query['flow'])\n\nres.render('recovery', flow)\n})\n```\n\nMore information can be found at [Ory Kratos Account Recovery Documentation](../self-service/flows/account-recovery).",
      successDescription: 'recoveryFlow',
    })
    .input(v.object({ id: v.string() }))
    .output(RecoveryFlowSchema),
  postSelfServiceRegistration: oc
    .route({
      method: 'POST',
      path: '/self-service/registration',
      tags: ['frontend'],
      summary: 'Update Registration Flow',
      description:
        "Use this endpoint to complete a registration flow by sending an identity's traits and password. This endpoint\nbehaves differently for API and browser flows.\n\nAPI flows expect `application/json` to be sent in the body and respond with\nHTTP 200 and a application/json body with the created identity success - if the session hook is configured the\n`session` and `session_token` will also be included;\nHTTP 410 if the original flow expired with the appropriate error messages set and optionally a `use_flow_id` parameter in the body;\nHTTP 400 on form validation errors.\n\nBrowser flows expect a Content-Type of `application/x-www-form-urlencoded` or `application/json` to be sent in the body and respond with\na HTTP 303 redirect to the post/after registration URL or the `return_to` value if it was set and if the registration succeeded;\na HTTP 303 redirect to the registration UI URL with the flow ID containing the validation errors otherwise.\n\nBrowser flows with an accept header of `application/json` will not redirect but instead respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\n\nIf this endpoint is called with `Accept: application/json` in the header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      successDescription: 'successfulNativeRegistration',
    })
    .input(v.object({ flow: v.string() }))
    .output(SuccessfulNativeRegistrationSchema),
  getSelfServiceRegistrationApi: oc
    .route({
      method: 'GET',
      path: '/self-service/registration/api',
      tags: ['frontend'],
      summary: 'Create Registration Flow for Native Apps',
      description:
        'This endpoint initiates a registration flow for API clients such as mobile devices, smart TVs, and so on.\n\nIf a valid provided session cookie or session token is provided, a 400 Bad Request error\nwill be returned unless the URL query parameter `?refresh=true` is set.\n\nTo fetch an existing registration flow call `/self-service/registration/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'registrationFlow',
    })
    .input(
      v.object({
        return_session_token_exchange_code: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        return_to: v.optional(v.string()),
        organization: v.optional(v.string()),
        identity_schema: v.optional(v.string()),
      }),
    )
    .output(RegistrationFlowSchema),
  getSelfServiceRegistrationBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/registration/browser',
      tags: ['frontend'],
      summary: 'Create Registration Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user registration flow. This endpoint will set the appropriate\ncookies and anti-CSRF measures required for browser-based flows.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.registration.ui_url` with the flow ID set as the query parameter `?flow=`. If a valid user session\nexists already, the browser will be redirected to `urls.default_redirect_url`.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_already_available`: The user is already signed in.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nIf this endpoint is called via an AJAX request, the response contains the registration flow without a redirect.\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).',
      successDescription: 'registrationFlow',
    })
    .input(
      v.object({
        return_to: v.optional(v.string()),
        login_challenge: v.optional(v.string()),
        after_verification_return_to: v.optional(v.string()),
        organization: v.optional(v.string()),
        identity_schema: v.optional(v.string()),
      }),
    )
    .output(RegistrationFlowSchema),
  getSelfServiceRegistrationFlows: oc
    .route({
      method: 'GET',
      path: '/self-service/registration/flows',
      tags: ['frontend'],
      summary: 'Get Registration Flow',
      description:
        "This endpoint returns a registration flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/registration', async function (req, res) {\nconst flow = await client.getRegistrationFlow(req.header('cookie'), req.query['flow'])\n\nres.render('registration', flow)\n})\n```\n\nThis request may fail due to several reasons. The `error.id` can be one of:\n\n`session_already_available`: The user is already signed in.\n`self_service_flow_expired`: The flow is expired and you should request a new one.\n\nMore information can be found at [Ory Kratos User Login](https://www.ory.com/docs/kratos/self-service/flows/user-login) and [User Registration Documentation](https://www.ory.com/docs/kratos/self-service/flows/user-registration).",
      successDescription: 'registrationFlow',
    })
    .input(v.object({ id: v.string() }))
    .output(RegistrationFlowSchema),
  postSelfServiceSettings: oc
    .route({
      method: 'POST',
      path: '/self-service/settings',
      tags: ['frontend'],
      summary: 'Complete Settings Flow',
      description:
        "Use this endpoint to complete a settings flow by sending an identity's updated password. This endpoint\nbehaves differently for API and browser flows.\n\nAPI-initiated flows expect `application/json` to be sent in the body and respond with\nHTTP 200 and an application/json body with the session token on success;\nHTTP 303 redirect to a fresh settings flow if the original flow expired with the appropriate error messages set;\nHTTP 400 on form validation errors.\nHTTP 401 when the endpoint is called without a valid session token.\nHTTP 403 when `selfservice.flows.settings.privileged_session_max_age` was reached or the session's AAL is too low.\nImplies that the user needs to re-authenticate.\n\nBrowser flows without HTTP Header `Accept` or with `Accept: text/*` respond with\na HTTP 303 redirect to the post/after settings URL or the `return_to` value if it was set and if the flow succeeded;\na HTTP 303 redirect to the Settings UI URL with the flow ID containing the validation errors otherwise.\na HTTP 303 redirect to the login endpoint when `selfservice.flows.settings.privileged_session_max_age` was reached or the session's AAL is too low.\n\nBrowser flows with HTTP Header `Accept: application/json` respond with\nHTTP 200 and a application/json body with the signed in identity and a `Set-Cookie` header on success;\nHTTP 303 redirect to a fresh login flow if the original flow expired with the appropriate error messages set;\nHTTP 401 when the endpoint is called without a valid session cookie.\nHTTP 403 when the page is accessed without a session cookie or the session's AAL is too low.\nHTTP 400 on form validation errors.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor (happens automatically for server-side browser flows) or change the configuration.\n\nIf this endpoint is called with a `Accept: application/json` HTTP header, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`session_refresh_required`: The identity requested to change something that needs a privileged session. Redirect\nthe identity to the login init endpoint with query parameters `?refresh=true&return_to=<the-current-browser-url>`,\nor initiate a refresh login flow otherwise.\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The flow was interrupted with `session_refresh_required` but apparently some other\nidentity logged in instead.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n`browser_location_change_required`: Usually sent when an AJAX request indicates that the browser needs to open a specific URL.\nMost likely used in Social Sign In flows.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).",
      successDescription: 'settingsFlow',
    })
    .input(v.object({ flow: v.string() }))
    .output(SettingsFlowSchema),
  getSelfServiceSettingsApi: oc
    .route({
      method: 'GET',
      path: '/self-service/settings/api',
      tags: ['frontend'],
      summary: 'Create Settings Flow for Native Apps',
      description:
        'This endpoint initiates a settings flow for API clients such as mobile devices, smart TVs, and so on.\nYou must provide a valid Ory Kratos Session Token for this endpoint to respond with HTTP 200 OK.\n\nTo fetch an existing settings flow call `/self-service/settings/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nIn the case of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).',
      successDescription: 'settingsFlow',
    })
    .input(v.object({ organization: v.optional(v.string()) }))
    .output(SettingsFlowSchema),
  getSelfServiceSettingsBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/settings/browser',
      tags: ['frontend'],
      summary: 'Create Settings Flow for Browsers',
      description:
        'This endpoint initializes a browser-based user settings flow. Once initialized, the browser will be redirected to\n`selfservice.flows.settings.ui_url` with the flow ID set as the query parameter `?flow=`. If no valid\nOry Kratos Session Cookie is included in the request, a login flow will be initialized.\n\nIf this endpoint is opened as a link in the browser, it will be redirected to\n`selfservice.flows.settings.ui_url` with the flow ID set as the query parameter `?flow=`. If no valid user session\nwas set, the browser will be redirected to the login endpoint.\n\nIf this endpoint is called via an AJAX request, the response contains the settings flow without any redirects\nor a 401 forbidden error if no valid session was set.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor (happens automatically for server-side browser flows) or change the configuration.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The requested `?return_to` address is not allowed to be used. Adjust this in the configuration!\n\nThis endpoint is NOT INTENDED for clients that do not have a browser (Chrome, Firefox, ...) as cookies are needed.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).',
      successDescription: 'settingsFlow',
    })
    .input(v.object({ return_to: v.optional(v.string()), organization: v.optional(v.string()) }))
    .output(SettingsFlowSchema),
  getSelfServiceSettingsFlows: oc
    .route({
      method: 'GET',
      path: '/self-service/settings/flows',
      tags: ['frontend'],
      summary: 'Get Settings Flow',
      description:
        "When accessing this endpoint through Ory Kratos' Public API you must ensure that either the Ory Kratos Session Cookie\nor the Ory Kratos Session Token are set.\n\nDepending on your configuration this endpoint might return a 403 error if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nYou can access this endpoint without credentials when using Ory Kratos' Admin API.\n\nIf this endpoint is called via an AJAX request, the response contains the flow without a redirect. In the\ncase of an error, the `error.id` of the JSON response body can be one of:\n\n`security_csrf_violation`: Unable to fetch the flow because a CSRF violation occurred.\n`session_inactive`: No Ory Session was found - sign in a user first.\n`security_identity_mismatch`: The flow was interrupted with `session_refresh_required` but apparently some other\nidentity logged in instead.\n\nMore information can be found at [Ory Kratos User Settings & Profile Management Documentation](../self-service/flows/user-settings).",
      successDescription: 'settingsFlow',
    })
    .input(v.object({ id: v.string() }))
    .output(SettingsFlowSchema),
  postSelfServiceVerification: oc
    .route({
      method: 'POST',
      path: '/self-service/verification',
      tags: ['frontend'],
      summary: 'Complete Verification Flow',
      description:
        'Use this endpoint to complete a verification flow. This endpoint\nbehaves differently for API and browser flows and has several states:\n\n`choose_method` expects `flow` (in the URL query) and `email` (in the body) to be sent\nand works with API- and Browser-initiated flows.\nFor API clients and Browser clients with HTTP Header `Accept: application/json` it either returns a HTTP 200 OK when the form is valid and HTTP 400 OK when the form is invalid\nand a HTTP 303 See Other redirect with a fresh verification flow if the flow was otherwise invalid (e.g. expired).\nFor Browser clients without HTTP Header `Accept` or with `Accept: text/*` it returns a HTTP 303 See Other redirect to the Verification UI URL with the Verification Flow ID appended.\n`sent_email` is the success state after `choose_method` when using the `link` method and allows the user to request another verification email. It\nworks for both API and Browser-initiated flows and returns the same responses as the flow in `choose_method` state.\n`passed_challenge` expects a `token` to be sent in the URL query and given the nature of the flow ("sending a verification link")\ndoes not have any API capabilities. The server responds with a HTTP 303 See Other redirect either to the Settings UI URL\n(if the link was valid) and instructs the user to update their password, or a redirect to the Verification UI URL with\na new Verification Flow ID which contains an error message that the verification link was invalid.\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      successDescription: 'verificationFlow',
    })
    .input(v.object({ flow: v.string(), token: v.optional(v.string()) }))
    .output(VerificationFlowSchema),
  getSelfServiceVerificationApi: oc
    .route({
      method: 'GET',
      path: '/self-service/verification/api',
      tags: ['frontend'],
      summary: 'Create Verification Flow for Native Apps',
      description:
        'This endpoint initiates a verification flow for API clients such as mobile devices, smart TVs, and so on.\n\nTo fetch an existing verification flow call `/self-service/verification/flows?flow=<flow_id>`.\n\nYou MUST NOT use this endpoint in client-side (Single Page Apps, ReactJS, AngularJS) nor server-side (Java Server\nPages, NodeJS, PHP, Golang, ...) browser applications. Using this endpoint in these applications will make\nyou vulnerable to a variety of CSRF attacks.\n\nThis endpoint MUST ONLY be used in scenarios such as native mobile apps (React Native, Objective C, Swift, Java, ...).\n\nMore information can be found at [Ory Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      successDescription: 'verificationFlow',
    })
    .input(v.object({ return_to: v.optional(v.string()) }))
    .output(VerificationFlowSchema),
  getSelfServiceVerificationBrowser: oc
    .route({
      method: 'GET',
      path: '/self-service/verification/browser',
      tags: ['frontend'],
      summary: 'Create Verification Flow for Browser Clients',
      description:
        'This endpoint initializes a browser-based account verification flow. Once initialized, the browser will be redirected to\n`selfservice.flows.verification.ui_url` with the flow ID set as the query parameter `?flow=`.\n\nIf this endpoint is called via an AJAX request, the response contains the recovery flow without any redirects.\n\nThis endpoint is NOT INTENDED for API clients and only works with browsers (Chrome, Firefox, ...).\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).',
      successDescription: 'verificationFlow',
    })
    .input(v.object({ return_to: v.optional(v.string()) }))
    .output(VerificationFlowSchema),
  getSelfServiceVerificationFlows: oc
    .route({
      method: 'GET',
      path: '/self-service/verification/flows',
      tags: ['frontend'],
      summary: 'Get Verification Flow',
      description:
        "This endpoint returns a verification flow's context with, for example, error details and other information.\n\nBrowser flows expect the anti-CSRF cookie to be included in the request's HTTP Cookie Header.\nFor AJAX requests you must ensure that cookies are included in the request or requests will fail.\n\nIf you use the browser-flow for server-side apps, the services need to run on a common top-level-domain\nand you need to forward the incoming HTTP Cookie header to this endpoint:\n\n```js\npseudo-code example\nrouter.get('/recovery', async function (req, res) {\nconst flow = await client.getVerificationFlow(req.header('cookie'), req.query['flow'])\n\nres.render('verification', flow)\n})\n```\n\nMore information can be found at [Ory Kratos Email and Phone Verification Documentation](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation).",
      successDescription: 'verificationFlow',
    })
    .input(v.object({ id: v.string() }))
    .output(VerificationFlowSchema),
  getSessions: oc
    .route({
      method: 'GET',
      path: '/sessions',
      tags: ['frontend'],
      summary: 'Get My Active Sessions',
      description:
        'This endpoints returns all other active sessions that belong to the logged-in user.\nThe current session can be retrieved by calling the `/sessions/whoami` endpoint.',
      successDescription: 'List My Session Response',
    })
    .input(
      v.object({
        per_page: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(1000n),
            ),
            '250',
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        ),
        page_size: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
              v.maxValue(500n),
            ),
            '250',
          ),
        ),
        page_token: v.optional(v.string()),
      }),
    )
    .output(v.array(SessionSchema)),
  deleteSessions: oc
    .route({
      method: 'DELETE',
      path: '/sessions',
      tags: ['frontend'],
      summary: 'Disable my other sessions',
      description:
        'Calling this endpoint invalidates all except the current session that belong to the logged-in user.\nSession data are not deleted.',
      successDescription: 'deleteMySessionsCount',
    })
    .output(DeleteMySessionsCountSchema),
  getSessionsTokenExchange: oc
    .route({
      method: 'GET',
      path: '/sessions/token-exchange',
      tags: ['frontend'],
      summary: 'Exchange Session Token',
      successDescription: 'successfulNativeLogin',
    })
    .input(v.object({ init_code: v.string(), return_to_code: v.string() }))
    .output(SuccessfulNativeLoginSchema),
  getSessionsWhoami: oc
    .route({
      method: 'GET',
      path: '/sessions/whoami',
      tags: ['frontend'],
      summary: 'Check Who the Current HTTP Session Belongs To',
      description:
        'Uses the HTTP Headers in the GET request to determine (e.g. by using checking the cookies) who is authenticated.\nReturns a session object in the body or 401 if the credentials are invalid or no credentials were sent.\nWhen the request it successful it adds the user ID to the \'X-Kratos-Authenticated-Identity-Id\' header\nin the response.\n\nIf you call this endpoint from a server-side application, you must forward the HTTP Cookie Header to this endpoint:\n\n```js\npseudo-code example\nrouter.get(\'/protected-endpoint\', async function (req, res) {\nconst session = await client.toSession(undefined, req.header(\'cookie\'))\n\nconsole.log(session)\n})\n```\n\nWhen calling this endpoint from a non-browser application (e.g. mobile app) you must include the session token:\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token")\n\nconsole.log(session)\n```\n\nWhen using a token template, the token is included in the `tokenized` field of the session.\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token", { tokenize_as: "example-jwt-template" })\n\nconsole.log(session.tokenized) // The JWT\n```\n\nDepending on your configuration this endpoint might return a 403 status code if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nThis endpoint is useful for:\n\nAJAX calls. Remember to send credentials and set up CORS correctly!\nReverse proxies and API Gateways\nServer-side calls - use the `X-Session-Token` header!\n\nThis endpoint authenticates users by checking:\n\nif the `Cookie` HTTP header was set containing an Ory Kratos Session Cookie;\nif the `Authorization: bearer <ory-session-token>` HTTP header was set with a valid Ory Kratos Session Token;\nif the `X-Session-Token` HTTP header was set with a valid Ory Kratos Session Token.\n\nIf none of these headers are set or the cookie or token are invalid, the endpoint returns a HTTP 401 status code.\n\nAs explained above, this request may fail due to several reasons. The `error.id` can be one of:\n\n`session_inactive`: No active session was found in the request (e.g. no Ory Session Cookie / Ory Session Token).\n`session_aal2_required`: An active session was found but it does not fulfil the Authenticator Assurance Level, implying that the session must (e.g.) authenticate the second factor.',
      successDescription: 'session',
    })
    .input(v.object({ tokenize_as: v.optional(v.string()) }))
    .output(SessionSchema),
  deleteSessionsId: oc
    .route({
      method: 'DELETE',
      path: '/sessions/{id}',
      tags: ['frontend'],
      summary: 'Disable one of my sessions',
      description:
        'Calling this endpoint invalidates the specified session. The current session cannot be revoked.\nSession data are not deleted.',
      successStatus: 204,
      successDescription:
        'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
    })
    .input(v.object({ id: v.string() })),
  getVersion: oc
    .route({
      method: 'GET',
      path: '/version',
      tags: ['metadata'],
      summary: 'Return Running Software Version.',
      description:
        'This endpoint returns the version of Ory Kratos.\n\nIf the service supports TLS Edge Termination, this endpoint does not require the\n`X-Forwarded-Proto` header to be set.\n\nBe aware that if you are running multiple nodes of this service, the version will never\nrefer to the cluster state, only to a single instance.',
      successDescription: 'Returns the Ory Kratos version.',
    })
    .output(v.object({ version: v.pipe(v.string(), v.description('The version of Ory Kratos.')) })),
}
