import { os } from '@orpc/server'
import { type } from 'arktype'

export const postAdminPortalLinkTokens = os
  .route({
    method: 'POST',
    path: '/admin_portal_link_tokens',
    tags: ['Admin Portal Link Tokens'],
    summary: 'Create an Admin Portal Link Token',
    successStatus: 201,
    successDescription: '201 Created',
  })
  .input(
    type({
      'organization_id?': type('string').and(/^org_\w{27}$/),
      'it_contact_id?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'scopes?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      ).array(),
      'seconds_until_expiration?': 'number.integer > 0 & number.integer <= 86400',
      '+': 'reject',
    }),
  )
  .output(
    type({
      object: "'admin_portal_link_token'",
      id: type('string').and(/^aplt_[0-9A-Fa-f]{32}$/),
      admin_portal_link_id: type('string')
        .and(/^apl_\w{27}$/)
        .describe('The origin-level admin_portal_link this token was issued for.'),
      instance_id: type('string').and(/^ins_\w{27}$/),
      organization_id: type(type('string').and(/^org_\w{27}$/))
        .or('null')
        .describe('Optional. Present only when the link is scoped to an existing org.'),
      it_contact_id: type('string | null').describe(
        'Optional opaque reference to the IT contact associated with this link.',
      ),
      scopes: type('string[] | null').describe('Caller-provided scopes for this token.'),
      token: type('string').describe(
        'The single-use admin portal link token. Returned only on creation. URL-borne; treat as a secret.',
      ),
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the token will expire, in milliseconds.',
      ),
      created_at: type('number').describe(
        'The timestamp for when the token was created, in milliseconds.',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the token was last updated, in milliseconds.',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminPortalLinkTokensAdminPortalLinkTokenIDRevoke = os
  .route({
    method: 'POST',
    path: '/admin_portal_link_tokens/{adminPortalLinkTokenID}/revoke',
    tags: ['Admin Portal Link Tokens'],
    summary: 'Revoke an Admin Portal Link Token',
    successDescription: '200 OK',
  })
  .input(
    type({
      adminPortalLinkTokenID: type('string').and(/^aplt_[0-9A-Fa-f]{32}$/),
      'revocation_reason?': type('string | null'),
    }),
  )
  .output(
    type({
      object: "'admin_portal_link_token'",
      id: type('string').and(/^aplt_[0-9A-Fa-f]{32}$/),
      admin_portal_link_id: type('string')
        .and(/^apl_\w{27}$/)
        .describe('The origin-level admin_portal_link this token was issued for.'),
      instance_id: type('string').and(/^ins_\w{27}$/),
      organization_id: type(type('string').and(/^org_\w{27}$/))
        .or('null')
        .describe('Optional. Present only when the link is scoped to an existing org.'),
      it_contact_id: type('string | null').describe(
        'Optional opaque reference to the IT contact associated with this link.',
      ),
      scopes: type('string[] | null').describe('Caller-provided scopes for this token.'),
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the token will expire, in milliseconds.',
      ),
      created_at: type('number').describe(
        'The timestamp for when the token was created, in milliseconds.',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the token was last updated, in milliseconds.',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
