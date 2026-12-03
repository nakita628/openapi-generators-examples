import { os } from '@orpc/server'
import { type } from 'arktype'

export const getApiKeys = os
  .route({
    method: 'GET',
    path: '/api_keys',
    tags: ['API Keys'],
    summary: 'Get API Keys',
    successDescription: '200 OK',
  })
  .input(
    type({
      'type?': type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
      'include_invalid?': type("'true' | 'false'"),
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
      'query?': type('string'),
    }),
  )
  .output(
    type({
      data: type(
        type({
          object: "'api_key'",
          id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
          type: type('string').narrow(
            (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
          ),
          subject: type('string').and(/^(user|org|mch)_\w{27}$/),
          name: 'string',
          'description?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          ).or('null'),
          claims: 'unknown | null',
          scopes: 'string[]',
          revoked: 'boolean',
          revocation_reason: 'string | null',
          expired: 'boolean',
          expiration: type('number | null').describe(
            'The timestamp for when the API key will expire, in milliseconds',
          ),
          created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
          last_used_at: type('number | null').describe(
            'The timestamp for when the API key was last used, in milliseconds',
          ),
          created_at: type('number').describe(
            'The timestamp for when the API key was created, in milliseconds',
          ),
          updated_at: type('number').describe(
            'The timestamp for when the API key was last updated, in milliseconds',
          ),
          '+': 'reject',
        }),
      ).array(),
      total_count: 'number',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeys = os
  .route({
    method: 'POST',
    path: '/api_keys',
    tags: ['API Keys'],
    summary: 'Create an API Key',
    successDescription: '200 OK',
  })
  .input(
    type({
      'type?': type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
      name: type('string')
        .and(/^(\S(.*\S)?)?$/)
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      subject: type('string').and(/^(user|org|mch|scim)_\w{27}$/),
      'claims?': 'unknown | null',
      'scopes?': 'string[]',
      'created_by?': type(type('string').and(/^user_\w{27}$/)).or('null'),
      'seconds_until_expiration?': 'number > 0 & number <= 2147483647 | null',
      '+': 'reject',
    }),
  )
  .output(
    type({
      object: "'api_key'",
      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
      name: 'string',
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      claims: 'unknown | null',
      scopes: 'string[]',
      secret: 'string',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the API key will expire, in milliseconds',
      ),
      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
      last_used_at: type('number | null').describe(
        'The timestamp for when the API key was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the API key was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the API key was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysApiKeyID = os
  .route({
    method: 'GET',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Get an API Key by ID',
    successDescription: '200 OK',
  })
  .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(
    type({
      object: "'api_key'",
      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
      name: 'string',
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      claims: 'unknown | null',
      scopes: 'string[]',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the API key will expire, in milliseconds',
      ),
      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
      last_used_at: type('number | null').describe(
        'The timestamp for when the API key was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the API key was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the API key was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiKeysApiKeyID = os
  .route({
    method: 'DELETE',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Delete an API Key',
    successDescription: '200 OK',
  })
  .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(type({ id: 'string', object: "'api_key'", deleted: 'true' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiKeysApiKeyID = os
  .route({
    method: 'PATCH',
    path: '/api_keys/{apiKeyID}',
    tags: ['API Keys'],
    summary: 'Update an API Key',
    successDescription: '200 OK',
  })
  .input(
    type({
      apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
      'claims?': type('unknown | null'),
      'scopes?': type('string[]'),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      'subject?': type('string').and(/^(user|org|mch|scim)_\w{27}$/),
      'seconds_until_expiration?': type('number > 0 & number <= 2147483647 | null'),
    }),
  )
  .output(
    type({
      object: "'api_key'",
      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
      name: 'string',
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      claims: 'unknown | null',
      scopes: 'string[]',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the API key will expire, in milliseconds',
      ),
      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
      last_used_at: type('number | null').describe(
        'The timestamp for when the API key was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the API key was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the API key was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiKeysApiKeyIDSecret = os
  .route({
    method: 'GET',
    path: '/api_keys/{apiKeyID}/secret',
    tags: ['API Keys'],
    summary: 'Get an API Key Secret',
    successDescription: '200 OK',
  })
  .input(type({ apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/) }))
  .output(type({ secret: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeysApiKeyIDRevoke = os
  .route({
    method: 'POST',
    path: '/api_keys/{apiKeyID}/revoke',
    tags: ['API Keys'],
    summary: 'Revoke an API Key',
    successDescription: '200 OK',
  })
  .input(
    type({
      apiKeyID: type('string').and(/^(ak|api_key)_[0-9A-Fa-f]{32}$/),
      'revocation_reason?': type('string | null'),
    }),
  )
  .output(
    type({
      object: "'api_key'",
      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
      name: 'string',
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      claims: 'unknown | null',
      scopes: 'string[]',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the API key will expire, in milliseconds',
      ),
      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
      last_used_at: type('number | null').describe(
        'The timestamp for when the API key was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the API key was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the API key was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiKeysVerify = os
  .route({
    method: 'POST',
    path: '/api_keys/verify',
    tags: ['API Keys'],
    summary: 'Verify an API Key',
    successDescription: '200 OK',
  })
  .input(type({ secret: 'string', '+': 'reject' }))
  .output(
    type({
      object: "'api_key'",
      id: type('string').and(/^ak_[0-9A-Fa-f]{32}$/),
      type: type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      subject: type('string').and(/^(user|org|mch)_\w{27}$/),
      name: 'string',
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
      ).or('null'),
      claims: 'unknown | null',
      scopes: 'string[]',
      revoked: 'boolean',
      revocation_reason: 'string | null',
      expired: 'boolean',
      expiration: type('number | null').describe(
        'The timestamp for when the API key will expire, in milliseconds',
      ),
      created_by: type(type('string').and(/^user_\w{27}$/)).or('null'),
      last_used_at: type('number | null').describe(
        'The timestamp for when the API key was last used, in milliseconds',
      ),
      created_at: type('number').describe(
        'The timestamp for when the API key was created, in milliseconds',
      ),
      updated_at: type('number').describe(
        'The timestamp for when the API key was last updated, in milliseconds',
      ),
      '+': 'reject',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
