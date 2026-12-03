import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  BatchPatchIdentitiesResponseSchema,
  CourierMessageStatusSchema,
  CreateIdentityBodySchema,
  CreateRecoveryCodeForIdentityBodySchema,
  CreateTestLoginFlowBodySchema,
  IdentitySchema,
  IdentityWithCredentialsSchema,
  LoginFlowSchema,
  ManageSessionsBodySchema,
  ManageSessionsResponseSchema,
  MessageSchema,
  PatchIdentitiesBodySchema,
  RecoveryCodeForIdentitySchema,
  RecoveryLinkForIdentitySchema,
  SessionSchema,
} from '../components'

export const getAdminCourierMessages = os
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
  .output(v.array(MessageSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminCourierMessagesId = os
  .route({
    method: 'GET',
    path: '/admin/courier/messages/{id}',
    tags: ['courier'],
    summary: 'Get a Message',
    description: 'Gets a specific messages by the given ID.',
    successDescription: 'message',
  })
  .input(v.object({ id: v.string() }))
  .output(MessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIdentities = os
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
  .output(v.array(IdentitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminIdentities = os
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
  .output(IdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminIdentities = os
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
  .output(BatchPatchIdentitiesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIdentitiesByExternalExternalID = os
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
  .output(IdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIdentitiesId = os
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
  .output(IdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdminIdentitiesId = os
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
        v.description("State is the identity's state.\nactive StateActive\ninactive StateInactive"),
      ),
      traits: v.pipe(
        v.object({}),
        v.description(
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
        ),
      ),
    }),
  )
  .output(IdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminIdentitiesId = os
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminIdentitiesId = os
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
  .output(IdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminIdentitiesIdCredentialsType = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminIdentitiesIdSessions = os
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
  .output(v.array(SessionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminIdentitiesIdSessions = os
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRecoveryCode = os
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
  .output(RecoveryCodeForIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminRecoveryLink = os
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
  .output(RecoveryLinkForIdentitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSessions = os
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
  .output(v.array(SessionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminSessions = os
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
  .output(ManageSessionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminSessionsId = os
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
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminSessionsId = os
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
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdminSessionsIdExtend = os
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
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminTestLoginFlows = os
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
  .output(LoginFlowSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
