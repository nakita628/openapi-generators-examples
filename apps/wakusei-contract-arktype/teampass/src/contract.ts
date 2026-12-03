import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CreatedResultSchema,
  DevicePairingCapabilitiesSchema,
  DevicePairingClaimSchema,
  DevicePairingProofSchema,
  DevicePairingStateSchema,
  FolderCreateBodySchema,
  FolderDeleteResultSchema,
  FolderNodeSchema,
  FolderUpdateBodySchema,
  FolderUpdateResultSchema,
  ItemCreateBodySchema,
  ItemSchema,
  ItemSummarySchema,
  ItemUpdateBodySchema,
  OfflineVaultPolicySchema,
  SecureSendCreateBodySchema,
  SecureSendCreatedSchema,
  SecureSendLinkSchema,
  SecureSendPolicySchema,
  SecureSendRevokedSchema,
  UserSchema,
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
  WritableFolderSchema,
} from './components'

export const contract = {
  postAuthorize: oc
    .route({
      method: 'POST',
      path: '/authorize',
      summary: 'Get a JWT from login + password + API key',
      successDescription: 'Authentication succeeded',
    })
    .input(type({ login: 'string', password: 'string', apikey: 'string' }))
    .output(
      type({
        token: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version returned in the response body, outside the JWT.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe(
            'Base TeamPass server version (major.minor.patch) returned in the response body.',
          ),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component returned in the response body.'),
      }),
    ),
  postAuthorizeToken: oc
    .route({
      method: 'POST',
      path: '/authorizeToken',
      summary: 'Get a JWT from a Personal Access Token (OAuth2/SSO users)',
      successDescription: 'Authentication succeeded',
    })
    .input(type({ login: 'string', token: type('string').and(/^[a-f0-9]{64}$/) }))
    .output(
      type({
        token: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version returned in the response body, outside the JWT.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe(
            'Base TeamPass server version (major.minor.patch) returned in the response body.',
          ),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component returned in the response body.'),
      }),
    ),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      summary: 'Revoke the current API session',
      description:
        "Flags the api_sessions row matching the token's jti as revoked — the JWT is then rejected on every endpoint until it expires. Legacy tokens without a session row invalidate the user's single legacy API session instead.",
      successDescription: 'Session revoked',
    })
    .output(type({ 'error?': 'boolean', 'message?': 'string' })),
  getItemGet: oc
    .route({
      method: 'GET',
      path: '/item/get',
      summary: 'Get item(s) by id, label or description',
      description:
        "Exactly one of 'id', 'label' or 'description' is required. 'label' and 'description' lookups are searches: they accept 'like', 'limit' and 'offset' and return X-Total-Count. renewal_period contains the stored individual renewal setting, not the effective folder/item deadline.",
      successDescription: 'Matching items (empty array when none)',
    })
    .input(
      type({
        'id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'label?': type('string'),
        'description?': type('string'),
        'like?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(ItemSchema).array()),
  getItemInFolders: oc
    .route({
      method: 'GET',
      path: '/item/inFolders',
      summary: 'Get items contained in a list of folders',
      successDescription: 'Items in the requested folders (empty array when none)',
    })
    .input(
      type({
        folders: type('string'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(ItemSchema).array()),
  getItemFindByUrl: oc
    .route({
      method: 'GET',
      path: '/item/findByUrl',
      summary: 'Find items whose URL matches',
      successDescription: 'Matching items (empty array when none)',
    })
    .input(type({ url: type('string') }))
    .output(type(ItemSummarySchema).array()),
  getItemGetOtp: oc
    .route({
      method: 'GET',
      path: '/item/getOtp',
      summary: 'Get the current TOTP code of an item',
      successDescription: 'Current TOTP code',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'otp_code?': 'string',
        'expires_in?': 'number.integer',
        'item_id?': 'number.integer',
        'algorithm?': "'sha1' | 'sha256' | 'sha512'",
        'digits?': '6 | 8',
        'period?': 'number.integer >= 1 & number.integer <= 86400',
      }),
    ),
  getItemChanges: oc
    .route({
      method: 'GET',
      path: '/item/changes',
      summary: 'Changes to apply to a client cache since a revision',
      description:
        'Delta feed for offline clients. Returns the items that changed after the given revision, and the ones the client must drop. Cursor based: store the returned cursor and pass it as `since` on the next call, repeating while `has_more` is true. A `full_sync_required` of true means the cursor cannot be served — read the vault through item/inFolders and adopt the returned cursor. Start there on a first synchronization, with `since=0`.',
      successDescription: 'Changes since the given revision',
    })
    .input(
      type({
        since: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
      }),
    )
    .output(
      type({
        'cursor?': type('number.integer').describe(
          'Cursor to store and send as `since` on the next call.',
        ),
        'has_more?': type('boolean').describe(
          'More changes are waiting: call again with the returned cursor.',
        ),
        'full_sync_required?': type('boolean').describe(
          'The cursor cannot be served. Rebuild the cache and adopt the returned cursor.',
        ),
        'changed?': type(ItemSchema).array(),
        'removed?': type(
          type({
            'id?': 'number.integer',
            'revision?': 'number.integer',
            'revision_changed_at?': type('number.integer').describe(
              'Unix UTC timestamp in seconds of the winning journal revision.',
            ),
            'reason?': type("'deleted' | 'purged' | 'out_of_scope'").describe(
              'deleted: soft deleted. purged: permanently removed. out_of_scope: still exists but no longer readable by the caller.',
            ),
          }),
        ).array(),
      }),
    ),
  getItemAllTags: oc
    .route({
      method: 'GET',
      path: '/item/allTags',
      summary: 'Get the distinct item tags the caller can read',
      successDescription: 'Tag list',
    })
    .output(type('string[]')),
  postItemCreate: oc
    .route({
      method: 'POST',
      path: '/item/create',
      summary: 'Create a new item',
      description:
        'All required fields must be present, even if empty. renewal_period is optional and defaults to 0. Idempotency-Key is optional; within the configured offline synchronization window (90 days by default, 0 for no limit) the same user, key and canonical creation intent return the original 201 response without repeating side effects.',
      successStatus: 201,
      successDescription: 'Item created',
    })
    .input(ItemCreateBodySchema)
    .output(CreatedResultSchema),
  putItemUpdate: oc
    .route({
      method: 'PUT',
      path: '/item/update',
      summary: 'Update an existing item',
      description:
        "Requires 'id' plus at least one updatable field (label, password, description, login, email, url, tags, anyone_can_modify, icon, folder_id, totp, fields, renewal_period). Moving an item out of a personal folder into a shared one redistributes its encryption keys synchronously, so it must be requested on its own: combining it with any other updatable field returns 422. It returns 422 as well when a source encryption key cannot be recovered (the item stays personal), and 409 when the item was modified concurrently. Moving a shared item into the caller's personal folder deletes the other users' encryption keys in the same step; it returns 422 when the caller does not hold every key of the item yet. A move requires the delete right on the item's current folder and the edit right on the target folder, like the web interface: it returns 403 on a current folder granted as ND or NDNE, or a target folder granted as NE, NDNE or R. Omitting renewal_period preserves it; 0 disables the individual policy without resetting password age. A change to renewal_period returns 409 for an item linked to LAPR while the module is enabled (managed account or endpoint connection credential); an unchanged value is accepted.",
      successDescription: 'Item updated',
    })
    .input(ItemUpdateBodySchema)
    .output(
      type({
        'error?': 'boolean',
        'message?': 'string',
        'item_id?': 'number.integer',
        'revision?': type('number.integer').describe('Revision of the item after the update'),
        'revision_changed_at?': type('number.integer | null').describe(
          'Unix UTC timestamp in seconds paired with the returned revision; null when the date is unknown.',
        ),
      }),
    ),
  deleteItemDelete: oc
    .route({
      method: 'DELETE',
      path: '/item/delete',
      summary: 'Soft-delete an item',
      description:
        'The optional revision is an optimistic-concurrency precondition. Idempotency-Key makes a successful deletion replayable for the configured offline synchronization window (90 days by default, 0 for no limit) without allocating another revision or repeating side effects.',
      successDescription: 'Item deleted',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'revision?': type('unknown').pipe(
          (data) => (data === '' ? undefined : data),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 0 & number.integer <= 4294967295'),
        ),
      }),
    )
    .output(
      type({
        'error?': 'boolean',
        'message?': 'string',
        'item_id?': 'number.integer',
        'revision?': type('number.integer').describe('Deletion revision exposed by item/changes'),
        'revision_changed_at?': type('number.integer | null').describe(
          'Unix UTC timestamp paired with the deletion revision',
        ),
      }),
    ),
  getFolderListFolders: oc
    .route({
      method: 'GET',
      path: '/folder/listFolders',
      summary: 'List the folder tree accessible to the user',
      description:
        "Returns a hierarchical tree. Pagination ('offset'/'limit') applies to the root-level entries; X-Total-Count is the total number of root entries.",
      successDescription: 'Folder tree (empty array when the user has no accessible folder)',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(FolderNodeSchema).array()),
  getFolderWritableFolders: oc
    .route({
      method: 'GET',
      path: '/folder/writableFolders',
      summary: 'List accessible folders with item and folder-management capabilities',
      description:
        "Historical name — returns ALL accessible folders. access_type, is_readonly, can_create, can_edit and can_delete describe operations on items contained in the folder. The can_*_folder fields describe folder-management UI capabilities and never replace the authoritative checks performed by POST /folder/create, PUT /folder/update and DELETE /folder/delete. Rows are ordered by 'position' (MPTT pre-order), so parent_id + level + position rebuild the exact folder hierarchy, sibling order included.",
      successDescription: 'Flat folder list',
    })
    .output(type(WritableFolderSchema).array()),
  postFolderCreate: oc
    .route({
      method: 'POST',
      path: '/folder/create',
      summary: 'Create a new folder',
      successStatus: 201,
      successDescription:
        'Folder created (no Location header: the API has no folder get-by-id endpoint yet; the body carries newId)',
    })
    .input(FolderCreateBodySchema)
    .output(CreatedResultSchema),
  putFolderUpdate: oc
    .route({
      method: 'PUT',
      path: '/folder/update',
      summary: 'Update an existing folder (partial update)',
      description:
        "PUT only. Every field except 'id' is optional; unspecified fields keep their current value. 'access_rights' is not updatable here (roles-management concern). Only administrators may change deletion_protected. Personal root folders cannot be renamed or moved, and cross-domain (personal ↔ shared) moves are rejected.",
      successDescription: 'Folder updated',
    })
    .input(FolderUpdateBodySchema)
    .output(FolderUpdateResultSchema),
  deleteFolderDelete: oc
    .route({
      method: 'DELETE',
      path: '/folder/delete',
      summary: 'Soft-delete a folder and its descendants',
      description:
        'DELETE only. The folder and all its descendants go to the recycle bin (restorable from Utilities → Recycled bin); contained items are soft-deleted. Personal root folders and folder id 0 cannot be deleted. The operation returns 409 when the subtree contains a deletion-protected folder or, while LAPR is enabled, an active item linked to a managed account or endpoint credential.',
      successDescription: 'Folder deleted',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(FolderDeleteResultSchema),
  getUserList: oc
    .route({
      method: 'GET',
      path: '/user/list',
      summary: 'List users (admin only)',
      successDescription: 'User list (sensitive columns are never returned)',
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 500'),
      }),
    )
    .output(type(UserSchema).array()),
  getMiscRefreshExtensionSettings: oc
    .route({
      method: 'GET',
      path: '/misc/refreshExtensionSettings',
      summary: 'Get browser extension connection settings',
      successDescription: 'Browser extension connection settings',
    })
    .output(
      type({
        extension_fqdn: 'string',
        extension_key: 'string',
        extension_url: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version, refreshed independently of authentication.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe('Base TeamPass server version (major.minor.patch).'),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component.'),
      }),
    ),
  postMiscRefreshExtensionSettings: oc
    .route({
      method: 'POST',
      path: '/misc/refreshExtensionSettings',
      summary: 'Get browser extension connection settings (POST variant)',
      successDescription: 'Browser extension connection settings',
    })
    .output(
      type({
        extension_fqdn: 'string',
        extension_key: 'string',
        extension_url: 'string',
        teampass_version: type('string')
          .and(/^\d+\.\d+\.\d+\.\d+$/)
          .describe(
            'Complete TeamPass server release version, refreshed independently of authentication.',
          ),
        teampass_version_major: type('string')
          .and(/^\d+\.\d+\.\d+$/)
          .describe('Base TeamPass server version (major.minor.patch).'),
        teampass_version_minor: type('string')
          .and(/^\d+$/)
          .describe('Final TeamPass release revision component.'),
      }),
    ),
  postWebauthnCreate: oc
    .route({
      method: 'POST',
      path: '/webauthn/create',
      summary: 'Create a passkey on an item',
      description:
        "TeamPass acts as the authenticator: it generates an ES256 key pair, stores the private key encrypted like an item password and returns what the extension needs to build the PublicKeyCredential. Needs the update right and edit access to the item's folder. Returns 503 while passkey support is disabled.",
      successStatus: 201,
      successDescription: 'Passkey created',
    })
    .input(WebauthnCreateBodySchema)
    .output(WebauthnCreatedCredentialSchema),
  getWebauthnList: oc
    .route({
      method: 'GET',
      path: '/webauthn/list',
      summary: 'List usable passkeys',
      description:
        'Passkeys on items the caller can read, whose keys have reached the caller. At least one filter is mandatory.',
      successDescription: 'Passkeys, possibly empty',
    })
    .input(
      type({
        'rp_id?': type('string'),
        'item_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type(WebauthnCredentialSchema).array()),
  postWebauthnAssert: oc
    .route({
      method: 'POST',
      path: '/webauthn/assert',
      summary: 'Sign an assertion with a passkey',
      description:
        "The private key is decrypted and used on the server only. Each call increments the signature counter and is written to the item history. 422 when the caller's keys cannot decrypt the passkey yet (retry once the background task has distributed them).",
      successDescription: 'Assertion',
    })
    .input(WebauthnAssertBodySchema)
    .output(WebauthnAssertionSchema),
  deleteWebauthnDelete: oc
    .route({
      method: 'DELETE',
      path: '/webauthn/delete',
      summary: 'Delete a passkey',
      description:
        "Deletes the passkey and its encryption keys. Needs the update right and edit access to the item's folder. The account on the site keeps the public key: remove it there too.",
      successDescription: 'Passkey deleted',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    )
    .output(type({ 'error?': 'boolean', 'id?': 'number.integer', 'item_id?': 'number.integer' })),
  getOfflineVaultPolicy: oc
    .route({
      method: 'GET',
      path: '/offlineVault/policy',
      summary: 'Offline vault policy for the browser extension',
      description:
        'Whether the caller may keep an encrypted copy of their items on their computer, and within which limits. Always 200. A client erases its copy when allowed is false, and when retention_days.max elapses without a successful contact. The copy itself is read through item/inFolders and item/changes. Not counted as user activity.',
      successDescription: 'Policy',
    })
    .output(OfflineVaultPolicySchema),
  getSecureSendPolicy: oc
    .route({
      method: 'GET',
      path: '/secureSend/policy',
      summary: 'Secure Send policy for API clients',
      description:
        'Instance limits and options a client needs to build its Secure Send form. Always 200: hide the item action when enabled or item_send_allowed is false, and the note action when note_send_allowed is false. Not counted as user activity.',
      successDescription: 'Policy',
    })
    .output(SecureSendPolicySchema),
  postSecureSendCreate: oc
    .route({
      method: 'POST',
      path: '/secureSend/create',
      summary: 'Create a Secure Send link for an item or a note',
      description:
        'Creates a limited-view, expiring link to a snapshot of an item the caller can read (type item, the default) or to a note whose content the caller supplies (type note, requires the note sends setting), with the same policy, audit and email delivery as the web interface. Requires the read right, one-time view links and the secure_send_api_enabled setting. The returned url is a bearer secret: never log it, and send the passphrase through another channel. No Idempotency-Key support: a lost response leaves at most one unused link, which expires on its own. Error responses carry a machine-readable reason member.',
      successStatus: 201,
      successDescription: 'Link created',
    })
    .input(SecureSendCreateBodySchema)
    .output(SecureSendCreatedSchema),
  getSecureSendList: oc
    .route({
      method: 'GET',
      path: '/secureSend/list',
      summary: "List the caller's Secure Send links",
      description:
        "The caller's links, created through the web or the API, that can still be opened or are suspended by a policy, newest first. Expired, exhausted and blocked links, and item links whose item the caller can no longer read, are left out. Never returns a link URL, which the server does not keep. Requires the read right only; does not depend on secure_send_api_enabled, so a client can find links to revoke. Empty while one-time view links are off.",
      successDescription: "The caller's links (empty array when none)",
    })
    .input(
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type(SecureSendLinkSchema).array()),
  deleteSecureSendRevoke: oc
    .route({
      method: 'DELETE',
      path: '/secureSend/revoke',
      summary: "Revoke one of the caller's Secure Send links",
      description:
        'Deletes a link the caller created, through the web or the API, and records a revoked event in the Secure Send audit journal. Requires the read right only, like create. Available whatever the Secure Send settings, like the web: removing a link only narrows exposure. A link that does not exist and a link of another user both answer 404 not_found, so a retry after a lost response also answers 404: treat it as revoked. No Idempotency-Key support.',
      successDescription: 'Link revoked',
    })
    .input(
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2147483647'),
      }),
    )
    .output(SecureSendRevokedSchema),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      summary: 'This OpenAPI 3.1 contract',
      successDescription: 'The OpenAPI document',
    })
    .output(type({})),
  getDevicePairingCapabilities: oc
    .route({
      method: 'GET',
      path: '/devicePairing/capabilities',
      tags: ['External devices'],
      summary: 'Detect experimental external device pairing',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      successDescription:
        'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
    })
    .output(DevicePairingCapabilitiesSchema),
  postDevicePairingCredentialStatus: oc
    .route({
      method: 'POST',
      path: '/devicePairing/credentialStatus',
      tags: ['Device pairing'],
      summary: 'Prove whether a device credential remains authorized',
      description:
        'Experimental. Requires the exact PAT in a JSON body, trusted HTTPS and network ACL compliance. Available even when API or pairing is disabled. Known revoked credentials retain a hash-only proof record; unknown proofs receive a uniform 401. A generic 401 is never a local-vault wipe instruction.',
      successDescription: 'Possession-proven credential state; no PAT or private key is returned.',
    })
    .input(type({ token: type('string').and(/^[a-f0-9]{64}$/) }))
    .output(
      type({
        credential_id: 'number.integer',
        state: "'active' | 'pending' | 'suspended' | 'invalidated'",
        reason:
          "'revoked' | 'expired' | 'access_removed' | 'keys_changed' | 'not_confirmed' | null",
        expires_at: 'number.integer | null',
        server_time: 'number.integer',
        server_url: 'string.url',
      }),
    ),
  postDevicePairingClaim: oc
    .route({
      method: 'POST',
      path: '/devicePairing/claim',
      tags: ['External devices'],
      summary: 'Reserve an immutable external device claim',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      successDescription:
        'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
    })
    .input(DevicePairingClaimSchema)
    .output(DevicePairingStateSchema),
  postDevicePairingStatus: oc
    .route({
      method: 'POST',
      path: '/devicePairing/status',
      tags: ['External devices'],
      summary: 'Poll a claim using its verifier',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      successDescription:
        'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
    })
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema),
  postDevicePairingConsume: oc
    .route({
      method: 'POST',
      path: '/devicePairing/consume',
      tags: ['External devices'],
      summary: 'Receive the approved protected credential',
      description:
        'Experimental, disabled by default. Requires API enablement, strict HTTPS and network ACLs. No web session authorizes a device endpoint. Secrets are body-only. Responses are no-store. See docs/api/device-pairing.md.',
      successDescription:
        'Current state. Terminal states return no credential. Only an approved, proven claim receives a protected handoff.',
    })
    .input(DevicePairingProofSchema)
    .output(DevicePairingStateSchema),
}
