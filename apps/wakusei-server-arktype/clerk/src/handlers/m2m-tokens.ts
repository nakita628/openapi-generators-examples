import { os } from '@orpc/server'
import { type } from 'arktype'

export const getM2mTokens = os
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
    type({
      subject: type('string').and(/^mch_\w{27}$/),
      'revoked?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'expired?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ).or('null'),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 100'),
      'offset?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .to('number >= 0'),
        ).or('null'),
      ),
    }),
  )
  .output(
    type({
      m2m_tokens: type(
        type({
          object: "'machine_to_machine_token'",
          id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
          subject: type('string').and(/^mch_\w{27}$/),
          'claims?': 'unknown | null',
          'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
          revoked: 'boolean',
          revocation_reason: 'string | null',
          expired: 'boolean',
          expiration: type('number | null').describe(
            'The timestamp for when the token will expire, in milliseconds',
          ),
          last_used_at: type('number | null').describe(
            'The timestamp for when the token was last used, in milliseconds',
          ),
          created_at: type('number').describe(
            'The timestamp for when the token was created, in milliseconds',
          ),
          updated_at: type('number').describe(
            'The timestamp for when the token was last updated, in milliseconds',
          ),
          '+': 'reject',
        }),
      ).array(),
      total_count: 'number',
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postM2mTokens = os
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
    type({
      'token_format?': "'opaque' | 'jwt'",
      'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
      'claims?': 'unknown | null',
      'min_remaining_ttl_seconds?': type('number.integer >= 0').describe(
        "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
      ),
      '+': 'reject',
    }),
  )
  .output(
    type({
      object: "'machine_to_machine_token'",
      id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
      subject: type('string').and(/^mch_\w{27}$/),
      'claims?': 'unknown | null',
      'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
      token: 'string',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the token will expire, in milliseconds',
      ),
      last_used_at: type('number | null').describe(
        'The timestamp for when the token was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the token was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the token was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postM2mTokensM2mTokenIdRevoke = os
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
    type({
      m2m_token_id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
      'revocation_reason?': type('string | null'),
    }),
  )
  .output(
    type({
      object: "'machine_to_machine_token'",
      id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
      subject: type('string').and(/^mch_\w{27}$/),
      'claims?': 'unknown | null',
      'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the token will expire, in milliseconds',
      ),
      last_used_at: type('number | null').describe(
        'The timestamp for when the token was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the token was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the token was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postM2mTokensVerify = os
  .route({
    method: 'POST',
    path: '/m2m_tokens/verify',
    tags: ['M2M Tokens'],
    summary: 'Verify a M2M Token',
    description:
      'Verifies a M2M Token.\n\nThis endpoint can be authenticated by either a Machine Secret Key or by a Clerk Secret Key.\n\n- When verifying a M2M Token with a Machine Secret Key, the token must be granted access to the Machine associated with the Machine Secret Key.\n- When verifying a M2M Token with a Clerk Secret Key, any token on the Instance can be verified.',
    successDescription: '200 OK',
  })
  .input(type({ token: 'string', '+': 'reject' }))
  .output(
    type({
      object: "'machine_to_machine_token'",
      id: type('string').and(/^mt_[0-9A-Fa-f]{32}$/),
      subject: type('string').and(/^mch_\w{27}$/),
      'claims?': 'unknown | null',
      'scopes?': type(type('string').and(/^mch_\w{27}$/)).array(),
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the token will expire, in milliseconds',
      ),
      last_used_at: type('number | null').describe(
        'The timestamp for when the token was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the token was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the token was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
