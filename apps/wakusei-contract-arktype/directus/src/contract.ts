import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  ActivitySchema,
  CollectionsSchema,
  CommentsSchema,
  DiffSchema,
  ExtensionsSchema,
  FieldsSchema,
  FilesSchema,
  FlowsSchema,
  FoldersSchema,
  MetadataSchema,
  OperationsSchema,
  PermissionsSchema,
  PresetsSchema,
  QuerySchema,
  RelationsSchema,
  RevisionsSchema,
  RolesSchema,
  SchemaSchema,
  SettingsSchema,
  UsersSchema,
  VersionsSchema,
} from './components'

export const contract = {
  getActivity: oc
    .route({
      method: 'GET',
      path: '/activity',
      tags: ['Activity'],
      summary: 'List Activity Actions',
      description: 'Returns a list of activity actions.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(ActivitySchema).array(), 'meta?': MetadataSchema })),
  getActivityId: oc
    .route({
      method: 'GET',
      path: '/activity/{id}',
      tags: ['Activity'],
      summary: 'Retrieve an Activity Action',
      description:
        'Retrieves the details of an existing activity action. Provide the primary key of the activity action and Directus will return the corresponding information.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': ActivitySchema })),
  getAssetsId: oc
    .route({
      method: 'GET',
      path: '/assets/{id}',
      tags: ['Assets'],
      summary: 'Get an Asset',
      description: 'Image typed files can be dynamically resized and transformed to fit any need.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'key?': type('string'),
        'transforms?': type('string'),
        'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['Authentication'],
      summary: 'Retrieve a Temporary Access Token',
      description: 'Retrieve a Temporary Access Token',
      successDescription: 'Successful authentification',
    })
    .input(
      type({
        email: type('string').describe(
          "Email address of the user you're retrieving the access token for.",
        ),
        password: type('string').describe('Password of the user.'),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
        'otp?': type('string').describe("The user's one-time-password (if MFA is enabled)."),
      }),
    )
    .output(
      type({
        'data?': type({
          'access_token?': 'string',
          'expires?': 'number.integer',
          'refresh_token?': 'string',
        }),
      }),
    ),
  postAuthRefresh: oc
    .route({
      method: 'POST',
      path: '/auth/refresh',
      tags: ['Authentication'],
      summary: 'Refresh Token',
      description: 'Refresh a Temporary Access Token.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'refresh_token?': type('string').describe(
          "JWT access token you want to refresh. This token can't be expired.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'access_token?': 'string',
          'expires?': 'number.integer',
          'refresh_token?': 'string',
        }),
      }),
    ),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      tags: ['Authentication'],
      summary: 'Log Out',
      description: 'Log Out',
      successDescription: 'Request successful',
    })
    .input(
      type({
        'refresh_token?': type('string').describe(
          "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
        ),
        'mode?': type("'json' | 'cookie' | 'session'").describe(
          'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        ),
      }),
    ),
  postAuthPasswordRequest: oc
    .route({
      method: 'POST',
      path: '/auth/password/request',
      tags: ['Authentication'],
      summary: 'Request a Password Reset',
      description:
        'Request that a password reset email be sent. This does not apply to users authenticated through external providers (OAuth, SAML, LDAP, etc.).',
      successStatus: 201,
    })
    .input(
      type({
        email: type('string').describe("Email address of the user you're requesting a reset for."),
      }),
    ),
  postAuthPasswordReset: oc
    .route({
      method: 'POST',
      path: '/auth/password/reset',
      tags: ['Authentication'],
      summary: 'Reset a Password',
      description:
        'The request a password reset endpoint sends an email with a link to the admin app which in turn uses this endpoint to allow the user to reset their password.',
      successStatus: 201,
    })
    .input(
      type({
        token: type('string').describe('One-time use JWT token that is used to verify the user.'),
        password: type('string').describe('New password for the user.'),
      }),
    ),
  getAuthOauth: oc
    .route({
      method: 'GET',
      path: '/auth/oauth',
      tags: ['Authentication'],
      summary: 'List OAuth Providers',
      description: 'List configured OAuth providers.',
      successDescription: 'Successful request',
    })
    .output(type({ 'public?': 'boolean', 'data?': 'string[]' })),
  getAuthOauthProvider: oc
    .route({
      method: 'GET',
      path: '/auth/oauth/{provider}',
      tags: ['Authentication'],
      summary: 'Authenticated using an OAuth provider',
      description: 'Start OAuth flow using the specified provider',
      successDescription: 'Successful request',
    })
    .input(type({ provider: type('string'), 'redirect?': type('string') }))
    .output(type({ 'public?': 'boolean', 'data?': type({ 'token?': 'string' }) })),
  getItemsCollection: oc
    .route({
      method: 'GET',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'List Items',
      description: 'List the items.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'version?': type('string'),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(type({})).array(), 'meta?': MetadataSchema })),
  postItemsCollection: oc
    .route({
      method: 'POST',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Create an Item',
      description: 'Create a new item.',
      successDescription: 'Successful request',
    })
    .input(type({ collection: type('string') }))
    .output(type({})),
  deleteItemsCollection: oc
    .route({
      method: 'DELETE',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Delete Multiple Items',
      description: 'Delete multiple existing items.',
      successDescription: 'Successful request',
    })
    .input(type({ collection: type('string') })),
  patchItemsCollection: oc
    .route({
      method: 'PATCH',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Update Multiple Items',
      description: 'Update multiple items at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    )
    .output(type({ 'data?': type(type({})).array() })),
  getItemsCollectionId: oc
    .route({
      method: 'GET',
      path: '/items/{collection}/{id}',
      tags: ['Items'],
      summary: 'Retrieve an Item',
      description: 'Retrieve a single item by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'version?': type('string'),
        'versionRaw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({ 'data?': type({}) })),
  deleteItemsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/items/{collection}/{id}',
      tags: ['Items'],
      summary: 'Delete an Item',
      description: 'Delete an existing item.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    ),
  patchItemsCollectionId: oc
    .route({
      method: 'PATCH',
      path: '/items/{collection}/{id}',
      tags: ['Items'],
      summary: 'Update an Item',
      description: 'Update an existing item.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        id: type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .describe('Incremental index of the item.'),
            type('string').describe('Unique identifier of the item.'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': type({}) })),
  getPresets: oc
    .route({
      method: 'GET',
      path: '/presets',
      tags: ['Presets'],
      summary: 'List Presets',
      description: 'List the presets.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(PresetsSchema).array(), 'meta?': MetadataSchema })),
  postPresets: oc
    .route({
      method: 'POST',
      path: '/presets',
      tags: ['Presets'],
      summary: 'Create a Preset',
      description: 'Create a new preset.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('string').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({
            'key?': 'string',
            'field?': 'string',
            'operator?': 'string',
            'value?': 'number.integer',
          }),
        ).array(),
        'layout?': type('string').describe('Name of the view type that is used.'),
        'layout_query?': type('string').describe(
          "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'layout_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
      }),
    )
    .output(type({ 'data?': PresetsSchema })),
  deletePresets: oc.route({
    method: 'DELETE',
    path: '/presets',
    tags: ['Presets'],
    summary: 'Delete Multiple Presets',
    description: 'Delete multiple existing presets.',
    successDescription: 'Successful request',
  }),
  patchPresets: oc
    .route({
      method: 'PATCH',
      path: '/presets',
      tags: ['Presets'],
      summary: 'Update Multiple Presets',
      description: 'Update multiple presets at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'keys?': type('string[]'),
        'data?': type({
          collection: type('string').describe(
            'What collection this collection preset is used for.',
          ),
          'title?': type('string').describe(
            'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
          ),
          'role?': type('string').describe(
            'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          ),
          'search?': type('string').describe(
            'What the user searched for in search/filter in the header bar.',
          ),
          'filters?': type(
            type({
              'key?': 'string',
              'field?': 'string',
              'operator?': 'string',
              'value?': 'number.integer',
            }),
          ).array(),
          'layout?': type('string').describe('Name of the view type that is used.'),
          'layout_query?': type('string').describe(
            "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          ),
          'layout_options?': type('string').describe(
            'Options of the views. The properties in here are controlled by the layout.',
          ),
        }),
      }),
    )
    .output(type({ 'data?': type(PresetsSchema).array() })),
  getPresetsId: oc
    .route({
      method: 'GET',
      path: '/presets/{id}',
      tags: ['Presets'],
      summary: 'Retrieve a Preset',
      description: 'Retrieve a single preset by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': PresetsSchema })),
  deletePresetsId: oc
    .route({
      method: 'DELETE',
      path: '/presets/{id}',
      tags: ['Presets'],
      summary: 'Delete a Preset',
      description: 'Delete an existing preset.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchPresetsId: oc
    .route({
      method: 'PATCH',
      path: '/presets/{id}',
      tags: ['Presets'],
      summary: 'Update a Preset',
      description: 'Update an existing preset.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        collection: type('string').describe('What collection this collection preset is used for.'),
        'title?': type('string').describe(
          'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
        ),
        'role?': type('number.integer').describe(
          'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
        ),
        'search_query?': type('string').describe(
          'What the user searched for in search/filter in the header bar.',
        ),
        'filters?': type(
          type({ 'field?': 'string', 'operator?': 'string', 'value?': 'number.integer' }),
        ).array(),
        'view_type?': type('string').describe(
          'Name of the view type that is used. Defaults to tabular.',
        ),
        'view_query?': type('string').describe(
          "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
        ),
        'view_options?': type('string').describe(
          'Options of the views. The properties in here are controlled by the layout.',
        ),
        'translation?': type({}).describe(
          'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
        ),
      }),
    )
    .output(type({ 'data?': PresetsSchema })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'List Collections',
      description: 'Returns a list of the collections available in the project.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type(CollectionsSchema).array() })),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Collections'],
      summary: 'Create a Collection',
      description: 'Create a new collection in Directus.',
      successDescription: 'Successful request',
    })
    .input(type('unknown | unknown'))
    .output(type({ 'data?': CollectionsSchema })),
  getCollectionsId: oc
    .route({
      method: 'GET',
      path: '/collections/{id}',
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description: 'Retrieves the details of a single collection.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': CollectionsSchema })),
  deleteCollectionsId: oc
    .route({
      method: 'DELETE',
      path: '/collections/{id}',
      tags: ['Collections'],
      summary: 'Delete a Collection',
      description:
        'Delete an existing collection. Warning: This will delete the whole collection, including the items within. Proceed with caution.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchCollectionsId: oc
    .route({
      method: 'PATCH',
      path: '/collections/{id}',
      tags: ['Collections'],
      summary: 'Update a Collection',
      description: 'Update an existing collection.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'meta?': type({
          'icon?': type('string | null').describe(
            "Name of a Google Material Design Icon that's assigned to this collection.",
          ),
          'color?': type('string | null').describe(
            'Choose the color for the icon assigned to this collection.',
          ),
          'note?': type('string | null').describe('A note describing the collection.'),
          'display_template?': type('string | null').describe(
            'Text representation of how items from this collection are shown across the system.',
          ),
          'hidden?': type('boolean').describe(
            'Whether or not the collection is hidden from the navigation in the admin app.',
          ),
          'singleton?': type('boolean').describe(
            'Whether or not the collection is treated as a single object.',
          ),
          'translation?': type('string | null').describe(
            "Key value pairs of how to show this collection's name in different languages in the admin app.",
          ),
          'versioning?': type('boolean').describe(
            'Whether or not Content Versioning is enabled for this collection.',
          ),
          'archive_field?': type('string | null').describe('What field holds the archive value.'),
          'archive_app_filter?': type('string | null').describe(
            'What value to use for "archived" items.',
          ),
          'archive_value?': type('string | null').describe(
            'What value to use to "unarchive" items.',
          ),
          'unarchive_value?': type('string | null').describe(
            'Whether or not to show the "archived" filter.',
          ),
          'sort_field?': type('string | null').describe('The sort field in the collection.'),
        }).describe('Metadata of the collection.'),
      }),
    )
    .output(type({ 'data?': CollectionsSchema })),
  getComments: oc
    .route({
      method: 'GET',
      path: '/comments',
      tags: ['Comments'],
      summary: 'List Comments',
      description: 'List the comments.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(CommentsSchema).array(), 'meta?': MetadataSchema })),
  postComments: oc
    .route({
      method: 'POST',
      path: '/comments',
      tags: ['Comments'],
      summary: 'Create a Comment',
      description: 'Create a new comment.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        collection: type('string').describe('Which collection this collection comment is for.'),
        item: type('string'),
        comment: type('string'),
      }),
    )
    .output(type({ 'data?': CommentsSchema })),
  deleteComments: oc.route({
    method: 'DELETE',
    path: '/comments',
    tags: ['Comments'],
    summary: 'Delete Multiple Comments',
    description: 'Delete multiple existing comments.',
    successDescription: 'Successful request',
  }),
  patchComments: oc
    .route({
      method: 'PATCH',
      path: '/comments',
      tags: ['Comments'],
      summary: 'Update Multiple Comments',
      description: 'Update multiple comments at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'keys?': type('string[]'),
        'data?': type({
          collection: type('string').describe('Which collection this collection comment is for.'),
          'item?': 'string',
          'comment?': 'string',
        }),
      }),
    )
    .output(type({ 'data?': type(CommentsSchema).array() })),
  getCommentsId: oc
    .route({
      method: 'GET',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Retrieve a Comment',
      description: 'Retrieve a single comment by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': CommentsSchema })),
  deleteCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Delete a Comment',
      description: 'Delete an existing comment.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchCommentsId: oc
    .route({
      method: 'PATCH',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Update a Comment',
      description: 'Update an existing comment.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        collection: type('string').describe('Which collection this comment is for.'),
        'item?': type('string'),
        'comment?': type('string'),
      }),
    )
    .output(type({ 'data?': CommentsSchema })),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type(ExtensionsSchema).array() })),
  patchExtensionsName: oc
    .route({
      method: 'PATCH',
      path: '/extensions/{name}',
      tags: ['Extensions'],
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        name: type('string'),
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    )
    .output(type({ 'data?': ExtensionsSchema })),
  patchExtensionsBundleName: oc
    .route({
      method: 'PATCH',
      path: '/extensions/{bundle}/{name}',
      tags: ['Extensions'],
      summary: 'Update an Extension',
      description: 'Update an existing extension.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        bundle: type('string'),
        name: type('string'),
        'meta?': type({
          'enabled?': type('boolean').describe('Whether or not the extension is enabled.'),
        }).describe(
          'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
        ),
      }),
    )
    .output(type({ 'data?': ExtensionsSchema })),
  getFields: oc
    .route({
      method: 'GET',
      path: '/fields',
      tags: ['Fields'],
      summary: 'List All Fields',
      description: 'Returns a list of the fields available in the project.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type(FieldsSchema).array() })),
  getFieldsCollection: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}',
      tags: ['Fields'],
      summary: 'List Fields in Collection',
      description: 'Returns a list of the fields available in the given collection.',
      successDescription: 'Successful request',
    })
    .input(type({ collection: type('string') }))
    .output(type({ 'data?': type(FieldsSchema).array() })),
  postFieldsCollection: oc
    .route({
      method: 'POST',
      path: '/fields/{collection}',
      tags: ['Fields'],
      summary: 'Create Field in Collection',
      description: 'Create a new field in a given collection.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        field: type('string').describe(
          'Unique name of the field. Field name is unique within the collection.',
        ),
        type: type('string').describe(
          'Directus specific data type. Used to cast values in the API.',
        ),
        'schema?': type({
          'name?': type('string').describe('The name of the field.'),
          'table?': type('string').describe('The collection of the field.'),
          'type?': type('string').describe('The type of the field.'),
          'default_value?': type('string | null').describe('The default value of the field.'),
          'max_length?': type('number.integer | null').describe('The max length of the field.'),
          'is_nullable?': type('boolean').describe('If the field is nullable.'),
          'is_primary_key?': type('boolean').describe('If the field is primary key.'),
          'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
          'foreign_key_column?': type('string | null').describe(
            'Related column from the foreign key constraint.',
          ),
          'foreign_key_table?': type('string | null').describe(
            'Related table from the foreign key constraint.',
          ),
          'comment?': type('string | null').describe('Comment as saved in the database.'),
          'schema?': type('string').describe('Database schema (pg only).'),
          'foreign_key_schema?': type('string | null').describe(
            'Related schema from the foreign key constraint (pg only).',
          ),
        }).describe('The schema info.'),
        'meta?': type(
          type({
            'id?': type('number.integer').describe(
              'Unique identifier for the field in the `directus_fields` collection.',
            ),
            'collection?': type('string').describe(
              'Unique name of the collection this field is in.',
            ),
            'field?': type('string').describe(
              'Unique name of the field. Field name is unique within the collection.',
            ),
            'special?': type('string[] | null').describe('Transformation flag for field'),
            'system-interface?': type('string | null').describe(
              'What interface is used in the admin app to edit the value for this field.',
            ),
            'options?': type(type({}))
              .or('null')
              .describe(
                "Options for the interface that's used. This format is based on the individual interface.",
              ),
            'display?': type('string | null').describe(
              'What display is used in the admin app to display the value for this field.',
            ),
            'display_options?': type(type({}))
              .or('null')
              .describe(
                "Options for the display that's used. This format is based on the individual display.",
              ),
            'locked?': type('boolean').describe(
              'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
            ),
            'readonly?': type('boolean').describe(
              'Prevents the user from editing the value in the field.',
            ),
            'hidden?': type('boolean').describe('If this field should be hidden.'),
            'sort?': type('number.integer | null').describe(
              'Sort order of this field on the edit page of the admin app.',
            ),
            'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
              'Width of the field on the edit form.',
            ),
            'group?': type('number.integer | null').describe(
              'What field group this field is part of.',
            ),
            'translation?': type(type({}))
              .or('null')
              .describe(
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              ),
            'note?': type('string | null').describe(
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            ),
          }),
        )
          .or('null')
          .describe('The meta info.'),
      }),
    )
    .output(type({ 'data?': FieldsSchema })),
  getFieldsCollectionId: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Retrieve a Field',
      description: 'Retrieves the details of a single field in a given collection.',
      successDescription: 'Successful request',
    })
    .input(type({ collection: type('string'), id: type('string') }))
    .output(type({ 'data?': FieldsSchema })),
  deleteFieldsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Delete a Field',
      description: 'Delete an existing field.',
      successDescription: 'Successful request',
    })
    .input(type({ collection: type('string'), id: type('string') })),
  patchFieldsCollectionId: oc
    .route({
      method: 'PATCH',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Update a Field',
      description: 'Update an existing field.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        id: type('string'),
        'field?': type('string').describe(
          'Unique name of the field. Field name is unique within the collection.',
        ),
        'type?': type('string').describe(
          'Directus specific data type. Used to cast values in the API.',
        ),
        'schema?': type({
          'name?': type('string').describe('The name of the field.'),
          'table?': type('string').describe('The collection of the field.'),
          'type?': type('string').describe('The type of the field.'),
          'default_value?': type('string | null').describe('The default value of the field.'),
          'max_length?': type('number.integer | null').describe('The max length of the field.'),
          'is_nullable?': type('boolean').describe('If the field is nullable.'),
          'is_primary_key?': type('boolean').describe('If the field is primary key.'),
          'has_auto_increment?': type('boolean').describe('If the field has auto increment.'),
          'foreign_key_column?': type('string | null').describe(
            'Related column from the foreign key constraint.',
          ),
          'foreign_key_table?': type('string | null').describe(
            'Related table from the foreign key constraint.',
          ),
          'comment?': type('string | null').describe('Comment as saved in the database.'),
          'schema?': type('string').describe('Database schema (pg only).'),
          'foreign_key_schema?': type('string | null').describe(
            'Related schema from the foreign key constraint (pg only).',
          ),
        }).describe('The schema info.'),
        'meta?': type(
          type({
            'id?': type('number.integer').describe(
              'Unique identifier for the field in the `directus_fields` collection.',
            ),
            'collection?': type('string').describe(
              'Unique name of the collection this field is in.',
            ),
            'field?': type('string').describe(
              'Unique name of the field. Field name is unique within the collection.',
            ),
            'special?': type('string[] | null').describe('Transformation flag for field'),
            'system-interface?': type('string | null').describe(
              'What interface is used in the admin app to edit the value for this field.',
            ),
            'options?': type(type({}))
              .or('null')
              .describe(
                "Options for the interface that's used. This format is based on the individual interface.",
              ),
            'display?': type('string | null').describe(
              'What display is used in the admin app to display the value for this field.',
            ),
            'display_options?': type(type({}))
              .or('null')
              .describe(
                "Options for the display that's used. This format is based on the individual display.",
              ),
            'locked?': type('boolean').describe(
              'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
            ),
            'readonly?': type('boolean').describe(
              'Prevents the user from editing the value in the field.',
            ),
            'hidden?': type('boolean').describe('If this field should be hidden.'),
            'sort?': type('number.integer | null').describe(
              'Sort order of this field on the edit page of the admin app.',
            ),
            'width?': type("'half' | 'half-left' | 'half-right' | 'full' | 'fill' | null").describe(
              'Width of the field on the edit form.',
            ),
            'group?': type('number.integer | null').describe(
              'What field group this field is part of.',
            ),
            'translation?': type(type({}))
              .or('null')
              .describe(
                'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
              ),
            'note?': type('string | null').describe(
              'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
            ),
          }),
        )
          .or('null')
          .describe('The meta info.'),
      }),
    )
    .output(type({ 'data?': FieldsSchema })),
  getFiles: oc
    .route({
      method: 'GET',
      path: '/files',
      tags: ['Files'],
      summary: 'List Files',
      description: 'List the files.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(FilesSchema).array(), 'meta?': MetadataSchema })),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['Files'],
      summary: 'Create a File',
      description: 'Create a new file',
      successDescription: 'Successful request',
    })
    .input(type({ 'data?': 'string' }))
    .output(type({ 'data?': FilesSchema })),
  deleteFiles: oc.route({
    method: 'DELETE',
    path: '/files',
    tags: ['Files'],
    summary: 'Delete Multiple Files',
    description: 'Delete multiple existing files.',
    successDescription: 'Successful request',
  }),
  patchFiles: oc
    .route({
      method: 'PATCH',
      path: '/files',
      tags: ['Files'],
      summary: 'Update Multiple Files',
      description: 'Update multiple files at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': type({ 'data?': 'string' }),
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(FilesSchema).array() })),
  getFilesId: oc
    .route({
      method: 'GET',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Retrieve a Files',
      description: 'Retrieve a single file by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': FilesSchema })),
  deleteFilesId: oc
    .route({
      method: 'DELETE',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Delete a File',
      description: 'Delete an existing file.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchFilesId: oc
    .route({
      method: 'PATCH',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Update a File',
      description: "Update an existing file, and/or replace it's file contents.",
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'title?': type('string').describe(
          'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
        ),
        'filename_download?': type('string').describe(
          'Preferred filename when file is downloaded.',
        ),
        'description?': type('string | null').describe('Description for the file.'),
        'folder?': type(type('string').or(FoldersSchema))
          .or('null')
          .describe('Virtual folder where this file resides in.'),
        'tags?': type('string[] | null').describe(
          'Tags for the file. Is automatically populated based on Exif data for images.',
        ),
      }),
    )
    .output(type({ 'data?': FilesSchema })),
  getFlows: oc
    .route({
      method: 'GET',
      path: '/flows',
      tags: ['Flows'],
      summary: 'List Flows',
      description: 'Get all flows.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(FlowsSchema).array(), 'meta?': MetadataSchema })),
  postFlows: oc
    .route({
      method: 'POST',
      path: '/flows',
      tags: ['Flows'],
      summary: 'Create a Flow',
      description: 'Create a new flow.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': FlowsSchema })),
  deleteFlows: oc.route({
    method: 'DELETE',
    path: '/flows',
    tags: ['Flows'],
    summary: 'Delete Multiple Flows',
    description: 'Delete multiple existing flows.',
    successDescription: 'Successful request',
  }),
  patchFlows: oc
    .route({
      method: 'PATCH',
      path: '/flows',
      tags: ['Flows'],
      summary: 'Update Multiple Flows',
      description: 'Update multiple flows at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': FlowsSchema,
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(FlowsSchema).array() })),
  getFlowsId: oc
    .route({
      method: 'GET',
      path: '/flows/{id}',
      tags: ['Flows'],
      summary: 'Retrieve a Flow',
      description: 'Retrieve a single flow by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': FlowsSchema })),
  deleteFlowsId: oc
    .route({
      method: 'DELETE',
      path: '/flows/{id}',
      tags: ['Flows'],
      summary: 'Delete a Flow',
      description: 'Delete an existing flow',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchFlowsId: oc
    .route({
      method: 'PATCH',
      path: '/flows/{id}',
      tags: ['Flows'],
      summary: 'Update a Flow',
      description: 'Update an existing flow',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': FlowsSchema })),
  getFolders: oc
    .route({
      method: 'GET',
      path: '/folders',
      tags: ['Folders'],
      summary: 'List Folders',
      description: 'List the folders.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(FoldersSchema).array(), 'meta?': MetadataSchema })),
  postFolders: oc
    .route({
      method: 'POST',
      path: '/folders',
      tags: ['Folders'],
      summary: 'Create a Folder',
      description: 'Create a new folder.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        name: type('string').describe('Name of the folder.'),
        'parent?': type('number.integer').describe(
          'Unique identifier of the parent folder. This allows for nested folders.',
        ),
      }),
    )
    .output(type({ 'data?': FoldersSchema })),
  deleteFolders: oc.route({
    method: 'DELETE',
    path: '/folders',
    tags: ['Folders'],
    summary: 'Delete Multiple Folders',
    description: 'Delete multiple existing folders.',
    successDescription: 'Successful request',
  }),
  patchFolders: oc
    .route({
      method: 'PATCH',
      path: '/folders',
      tags: ['Folders'],
      summary: 'Update Multiple Folders',
      description: 'Update multiple folders at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': type({
          name: type('string').describe('Name of the folder.'),
          'parent?': type('number.integer').describe(
            'Unique identifier of the parent folder. This allows for nested folders.',
          ),
        }),
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(FoldersSchema).array() })),
  getFoldersId: oc
    .route({
      method: 'GET',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Retrieve a Folder',
      description: 'Retrieve a single folder by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': FoldersSchema })),
  deleteFoldersId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Delete a Folder',
      description: 'Delete an existing folder',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchFoldersId: oc
    .route({
      method: 'PATCH',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Update a Folder',
      description: 'Update an existing folder',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'name?': type('string').describe("Name of the folder. Can't be null or empty."),
        'parent?': type('number.integer').describe(
          'Unique identifier of the parent folder. This allows for nested folders.',
        ),
      }),
    )
    .output(type({ 'data?': FoldersSchema })),
  getOperations: oc
    .route({
      method: 'GET',
      path: '/operations',
      tags: ['Operations'],
      summary: 'List Operations',
      description: 'Get all operations.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(OperationsSchema).array(), 'meta?': MetadataSchema })),
  postOperations: oc
    .route({
      method: 'POST',
      path: '/operations',
      tags: ['Operations'],
      summary: 'Create an Operation',
      description: 'Create a new operation.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': OperationsSchema })),
  deleteOperations: oc.route({
    method: 'DELETE',
    path: '/operations',
    tags: ['Operations'],
    summary: 'Delete Multiple Operations',
    description: 'Delete multiple existing operations.',
    successDescription: 'Successful request',
  }),
  patchOperations: oc
    .route({
      method: 'PATCH',
      path: '/operations',
      tags: ['Operations'],
      summary: 'Update Multiple Operations',
      description: 'Update multiple operations at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': OperationsSchema,
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(OperationsSchema).array() })),
  getOperationsId: oc
    .route({
      method: 'GET',
      path: '/operations/{id}',
      tags: ['Operations'],
      summary: 'Retrieve an Operation',
      description: 'Retrieve a single operation by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': OperationsSchema })),
  deleteOperationsId: oc
    .route({
      method: 'DELETE',
      path: '/operations/{id}',
      tags: ['Operations'],
      summary: 'Delete an Operation',
      description: 'Delete an existing operation',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchOperationsId: oc
    .route({
      method: 'PATCH',
      path: '/operations/{id}',
      tags: ['Operations'],
      summary: 'Update an Operation',
      description: 'Update an existing operation',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': OperationsSchema })),
  getPermissions: oc
    .route({
      method: 'GET',
      path: '/permissions',
      tags: ['Permissions'],
      summary: 'List Permissions',
      description: 'List all permissions.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(PermissionsSchema).array(), 'meta?': MetadataSchema })),
  postPermissions: oc
    .route({
      method: 'POST',
      path: '/permissions',
      tags: ['Permissions'],
      summary: 'Create a Permission',
      description: 'Create a new permission.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'collection?': type('string').describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
          'If the user can post comments.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'role?': type('number.integer').describe(
          'Unique identifier of the role this permission applies to.',
        ),
        'read_field_blacklist?': type('string[]').describe(
          'Explicitly denies read access for specific fields.',
        ),
        'status?': type('string').describe('What status this permission applies to.'),
        'status_blacklist?': type('string[]').describe(
          'Explicitly denies specific statuses to be used.',
        ),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type('string[]').describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    )
    .output(type({ 'data?': PermissionsSchema })),
  deletePermissions: oc.route({
    method: 'DELETE',
    path: '/permissions',
    tags: ['Permissions'],
    summary: 'Delete Multiple Permissions',
    description: 'Delete multiple existing permissions.',
    successDescription: 'Successful request',
  }),
  patchPermissions: oc
    .route({
      method: 'PATCH',
      path: '/permissions',
      tags: ['Permissions'],
      summary: 'Update Multiple Permissions',
      description: 'Update multiple permissions at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'keys?': type('string[]'),
        'data?': type({
          'collection?': type('string').describe('What collection this permission applies to.'),
          'comment?': type("'none' | 'create' | 'update' | 'full'").describe(
            'If the user can post comments.',
          ),
          'create?': type("'none' | 'full'").describe('If the user can create items.'),
          'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
            'If the user is required to leave a comment explaining what was changed.',
          ),
          'read?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can read items.',
          ),
          'role?': type('number.integer').describe(
            'Unique identifier of the role this permission applies to.',
          ),
          'read_field_blacklist?': type('string[]').describe(
            'Explicitly denies read access for specific fields.',
          ),
          'status?': type('string').describe('What status this permission applies to.'),
          'status_blacklist?': type('string[]').describe(
            'Explicitly denies specific statuses to be used.',
          ),
          'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
            'If the user can update items.',
          ),
          'write_field_blacklist?': type('string[]').describe(
            'Explicitly denies write access for specific fields.',
          ),
        }),
      }),
    )
    .output(type({ 'data?': type(PermissionsSchema).array() })),
  getPermissionsMe: oc
    .route({
      method: 'GET',
      path: '/permissions/me',
      tags: ['Permissions'],
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type(PermissionsSchema).array() })),
  getPermissionsId: oc
    .route({
      method: 'GET',
      path: '/permissions/{id}',
      tags: ['Permissions'],
      summary: 'Retrieve a Permission',
      description: 'Retrieve a single permissions object by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': PermissionsSchema })),
  deletePermissionsId: oc
    .route({
      method: 'DELETE',
      path: '/permissions/{id}',
      tags: ['Permissions'],
      summary: 'Delete a Permission',
      description: 'Delete an existing permission',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchPermissionsId: oc
    .route({
      method: 'PATCH',
      path: '/permissions/{id}',
      tags: ['Permissions'],
      summary: 'Update a Permission',
      description: 'Update an existing permission',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'collection?': type({}).describe('What collection this permission applies to.'),
        'comment?': type("'none' | 'create' | 'update'").describe(
          'If the user can post comments. `full`.',
        ),
        'create?': type("'none' | 'full'").describe('If the user can create items.'),
        'delete?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'explain?': type("'none' | 'create' | 'update' | 'always'").describe(
          'If the user is required to leave a comment explaining what was changed.',
        ),
        'read?': type("'none' | 'mine' | 'role' | 'full'").describe('If the user can read items.'),
        'read_field_blacklist?': type({}).describe(
          'Explicitly denies read access for specific fields.',
        ),
        'role?': type({}).describe('Unique identifier of the role this permission applies to.'),
        'status?': type({}).describe('What status this permission applies to.'),
        'status_blacklist?': type({}).describe('Explicitly denies specific statuses to be used.'),
        'update?': type("'none' | 'mine' | 'role' | 'full'").describe(
          'If the user can update items.',
        ),
        'write_field_blacklist?': type({}).describe(
          'Explicitly denies write access for specific fields.',
        ),
      }),
    )
    .output(type({ 'data?': PermissionsSchema })),
  getRelations: oc
    .route({
      method: 'GET',
      path: '/relations',
      tags: ['Relations'],
      summary: 'List Relations',
      description: 'List the relations.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type(RelationsSchema).array() })),
  postRelations: oc
    .route({
      method: 'POST',
      path: '/relations',
      tags: ['Relations'],
      summary: 'Create a Relation',
      description: 'Create a new relation.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
      }),
    )
    .output(type({ 'data?': RelationsSchema })),
  getRelationsId: oc
    .route({
      method: 'GET',
      path: '/relations/{id}',
      tags: ['Relations'],
      summary: 'Retrieve a Relation',
      description: 'Retrieve a single relation by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': RelationsSchema })),
  deleteRelationsId: oc
    .route({
      method: 'DELETE',
      path: '/relations/{id}',
      tags: ['Relations'],
      summary: 'Delete a Relation',
      description: 'Delete an existing relation.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchRelationsId: oc
    .route({
      method: 'PATCH',
      path: '/relations/{id}',
      tags: ['Relations'],
      summary: 'Update a Relation',
      description: 'Update an existing relation',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'collection_many?': type('string').describe(
          'Collection that has the field that holds the foreign key.',
        ),
        'collection_one?': type('string').describe(
          'Collection on the _one_ side of the relationship.',
        ),
        'field_many?': type('string').describe(
          'Foreign key. Field that holds the primary key of the related collection.',
        ),
        'field_one?': type('string').describe(
          'Alias column that serves as the _one_ side of the relationship.',
        ),
        'junction_field?': type('string').describe(
          'Field on the junction table that holds the primary key of the related collection.',
        ),
      }),
    )
    .output(type({ 'data?': RelationsSchema })),
  getRevisions: oc
    .route({
      method: 'GET',
      path: '/revisions',
      tags: ['Revisions'],
      summary: 'List Revisions',
      description: 'List the revisions.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(RevisionsSchema).array(), 'meta?': MetadataSchema })),
  getRevisionsId: oc
    .route({
      method: 'GET',
      path: '/revisions/{id}',
      tags: ['Revisions'],
      summary: 'Retrieve a Revision',
      description: 'Retrieve a single revision by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': RevisionsSchema })),
  getRoles: oc
    .route({
      method: 'GET',
      path: '/roles',
      tags: ['Roles'],
      summary: 'List Roles',
      description: 'List the roles.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(RolesSchema).array(), 'meta?': MetadataSchema })),
  postRoles: oc
    .route({
      method: 'POST',
      path: '/roles',
      tags: ['Roles'],
      summary: 'Create a Role',
      description: 'Create a new role.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    )
    .output(type({ 'data?': RolesSchema })),
  deleteRoles: oc.route({
    method: 'DELETE',
    path: '/roles',
    tags: ['Roles'],
    summary: 'Delete Multiple Roles',
    description: 'Delete multiple existing roles.',
    successDescription: 'Successful request',
  }),
  patchRoles: oc
    .route({
      method: 'PATCH',
      path: '/roles',
      tags: ['Roles'],
      summary: 'Update Multiple Roles',
      description: 'Update multiple roles at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'keys?': type('string[]'),
        'data?': type({
          'description?': type('string').describe('Description of the role.'),
          'enforce_tfa?': type('boolean').describe(
            'Whether or not this role enforces the use of 2FA.',
          ),
          'external_id?': type('string').describe('ID used with external services in SCIM.'),
          'ip_access?': type('string[]').describe(
            'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          ),
          'module_listing?': type('string').describe(
            'Custom override for the admin app module bar navigation.',
          ),
          'name?': type('string').describe('Name of the role.'),
        }),
      }),
    )
    .output(type({ 'data?': type(RolesSchema).array() })),
  getRolesId: oc
    .route({
      method: 'GET',
      path: '/roles/{id}',
      tags: ['Roles'],
      summary: 'Retrieve a Role',
      description: 'Retrieve a single role by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': RolesSchema })),
  deleteRolesId: oc
    .route({
      method: 'DELETE',
      path: '/roles/{id}',
      tags: ['Roles'],
      summary: 'Delete a Role',
      description: 'Delete an existing role',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchRolesId: oc
    .route({
      method: 'PATCH',
      path: '/roles/{id}',
      tags: ['Roles'],
      summary: 'Update a Role',
      description: 'Update an existing role',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'description?': type('string').describe('Description of the role.'),
        'enforce_tfa?': type('boolean').describe(
          'Whether or not this role enforces the use of 2FA.',
        ),
        'external_id?': type('string').describe('ID used with external services in SCIM.'),
        'ip_access?': type('string[]').describe(
          'Array of IP addresses that are allowed to connect to the API as a user of this role.',
        ),
        'module_listing?': type('string').describe(
          'Custom override for the admin app module bar navigation.',
        ),
        'name?': type('string').describe('Name of the role.'),
      }),
    )
    .output(type({ 'data?': RolesSchema })),
  getSchemaSnapshot: oc
    .route({
      method: 'GET',
      path: '/schema/snapshot',
      tags: ['Schema'],
      summary: 'Retrieve Schema Snapshot',
      description: 'Retrieve the current schema. This endpoint is only available to admin users.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'includeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'excludeCollections?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(type({ 'data?': SchemaSchema })),
  postSchemaApply: oc
    .route({
      method: 'POST',
      path: '/schema/apply',
      tags: ['Schema'],
      summary: 'Apply Schema Difference',
      description:
        "Update the instance's schema by passing the diff previously retrieved via `/schema/diff` endpoint in the JSON request body or a JSON/YAML file. This endpoint is only available to admin users.",
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ 'data?': DiffSchema })),
  postSchemaDiff: oc
    .route({
      method: 'POST',
      path: '/schema/diff',
      tags: ['Schema'],
      summary: 'Retrieve Schema Difference',
      description:
        "Compare the current instance's schema against the schema snapshot in JSON request body or a JSON/YAML file and retrieve the difference. This endpoint is only available to admin users.",
      successDescription: 'Successful request',
    })
    .input(
      type({
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'mode?': type("'merge' | 'mirror'"),
        'data?': SchemaSchema,
      }),
    )
    .output(type({ 'data?': DiffSchema })),
  getServerInfo: oc
    .route({
      method: 'GET',
      path: '/server/info',
      tags: ['Server'],
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': type({}) })),
  getServerPing: oc.route({
    method: 'GET',
    path: '/server/ping',
    tags: ['Server'],
    summary: 'Ping',
    description: 'Ping, pong. Ping.. pong.',
    successDescription: 'Successful request',
  }),
  getSettings: oc
    .route({
      method: 'GET',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Retrieve Settings',
      description: 'List the settings.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': SettingsSchema })),
  patchSettings: oc
    .route({
      method: 'PATCH',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Update Settings',
      description: 'Update the settings',
      successDescription: 'Successful request',
    })
    .input(type({}))
    .output(type({ 'data?': SettingsSchema })),
  getUsers: oc
    .route({
      method: 'GET',
      path: '/users',
      tags: ['Users'],
      summary: 'List Users',
      description: 'List the users.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(UsersSchema).array(), 'meta?': MetadataSchema })),
  postUsers: oc
    .route({
      method: 'POST',
      path: '/users',
      tags: ['Users'],
      summary: 'Create a User',
      description: 'Create a new user.',
      successDescription: 'Successful request',
    })
    .input(UsersSchema)
    .output(type({ 'data?': UsersSchema })),
  deleteUsers: oc.route({
    method: 'DELETE',
    path: '/users',
    tags: ['Users'],
    summary: 'Delete Multiple Users',
    description: 'Delete multiple existing users.',
    successStatus: 204,
    successDescription: 'No content',
  }),
  patchUsers: oc
    .route({
      method: 'PATCH',
      path: '/users',
      tags: ['Users'],
      summary: 'Update Multiple Users',
      description: 'Update multiple users at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': UsersSchema,
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(UsersSchema).array() })),
  getUsersId: oc
    .route({
      method: 'GET',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Retrieve a User',
      description: 'Retrieve a single user by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': UsersSchema })),
  deleteUsersId: oc
    .route({
      method: 'DELETE',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete an existing user',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ id: type('string') })),
  patchUsersId: oc
    .route({
      method: 'PATCH',
      path: '/users/{id}',
      tags: ['Users'],
      summary: 'Update a User',
      description: 'Update an existing user',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'first_name?': type('string').describe('First name of the user.'),
        'last_name?': type('string').describe('Last name of the user.'),
        'email?': type('string.email').describe('Unique email address for the user.'),
        'password?': type('string').describe('Password of the user.'),
        'location?': type('string | null').describe("The user's location."),
        'title?': type('string | null').describe("The user's title."),
        'description?': type('string | null').describe("The user's description."),
        'tags?': type('string[] | null').describe("The user's tags."),
        'avatar?': type(type('string').or(FilesSchema)).or('null').describe("The user's avatar."),
        'language?': type('string').describe("The user's language used in Directus."),
        'theme?': type("'light' | 'dark' | 'auto'").describe('What theme the user is using.'),
        'tfa_secret?': type('string | null').describe(
          "The 2FA secret string that's used to generate one time passwords.",
        ),
        'status?': type("'active' | 'invited' | 'draft' | 'suspended' | 'deleted'").describe(
          'Status of the user.',
        ),
        'role?': type('string')
          .or(RolesSchema)
          .describe('Unique identifier of the role of this user.'),
        'token?': type('string | null').describe('Static token for the user.'),
        'last_access?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When this user used the API last.'),
        'last_page?': type('string | null').describe('Last page that the user was on.'),
      }),
    )
    .output(type({ 'data?': type({}) })),
  postUsersIdTfaDisable: oc
    .route({
      method: 'POST',
      path: '/users/{id}/tfa/disable',
      tags: ['Users'],
      summary: 'Disable 2FA for User',
      description: 'Disables two-factor authentication for a specific user. Requires admin access.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ id: type('string') })),
  postUsersInvite: oc
    .route({
      method: 'POST',
      path: '/users/invite',
      tags: ['Users'],
      summary: 'Invite User(s)',
      description:
        'Invites one or more users to this project. It creates a user with an invited status, and then sends an email to the user with instructions on how to activate their account.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        'email?': type('string').describe(
          'Email address or array of email addresses of the to-be-invited user(s).',
        ),
      }),
    ),
  postUsersInviteAccept: oc
    .route({
      method: 'POST',
      path: '/users/invite/accept',
      tags: ['Users'],
      summary: 'Accept User Invite',
      description: 'Accepts and enables an invited user using a JWT invitation token.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        'token?': type('string').describe('Accept invite token.'),
        'password?': type('string').describe('Password of the user.'),
      }),
    ),
  getUsersMe: oc
    .route({
      method: 'GET',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Retrieve Current User',
      description: 'Retrieve the currently authenticated user.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': UsersSchema })),
  patchUsersMe: oc
    .route({
      method: 'PATCH',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Update Current User',
      description: 'Update the currently authenticated user.',
      successDescription: 'Successful request',
    })
    .output(type({ 'data?': UsersSchema })),
  postUsersMeTfaDisable: oc.route({
    method: 'POST',
    path: '/users/me/tfa/disable',
    tags: ['Users'],
    summary: 'Disable 2FA',
    description: 'Disables two-factor authentication for the currently authenticated user.',
    successStatus: 204,
    successDescription: 'No content',
  }),
  postUsersMeTfaEnable: oc
    .route({
      method: 'POST',
      path: '/users/me/tfa/enable',
      tags: ['Users'],
      summary: 'Enable 2FA',
      description: 'Enables two-factor authentication for the currently authenticated user.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        secret: type('string').describe('The secret from the tfa/generate endpoint.'),
        otp: type('string').describe("One-time-password from the user's authenticator app."),
      }),
    ),
  postUsersMeTfaGenerate: oc
    .route({
      method: 'POST',
      path: '/users/me/tfa/generate',
      tags: ['Users'],
      summary: 'Generate 2FA Secret',
      description: 'Generates a TOTP secret and OTPauth URI for the currently authenticated user.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'password?': type('string').describe(
          "The user's current password. Required when using the default authentication provider.",
        ),
      }),
    )
    .output(
      type({
        'data?': type({
          'secret?': type('string').describe(
            'Base32-encoded TOTP secret to store in the authenticator app.',
          ),
          'otpauth_url?': type('string').describe('OTPauth URI for QR code generation.'),
        }),
      }),
    ),
  patchUsersMeTrackPage: oc
    .route({
      method: 'PATCH',
      path: '/users/me/track/page',
      tags: ['Users'],
      summary: 'Update Last Page',
      description:
        'Updates the last used page field of the currently authenticated user. This is used internally to be able to open the Directus admin app from the last page you used.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ 'last_page?': type('string').describe('Path of the page you used last.') })),
  postUsersRegister: oc
    .route({
      method: 'POST',
      path: '/users/register',
      tags: ['Users'],
      summary: 'Register a New User',
      description: 'Register a new user with the configured self-registration settings.',
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(
      type({
        email: type('string.email').describe('Email address of the new user.'),
        password: type('string').describe('Password for the new user.'),
        'first_name?': type('string').describe('First name of the new user.'),
        'last_name?': type('string').describe('Last name of the new user.'),
        'verification_url?': type('string.url').describe(
          'Custom URL for the email verification link.',
        ),
      }),
    ),
  getUsersRegisterVerifyEmail: oc
    .route({
      method: 'GET',
      path: '/users/register/verify-email',
      tags: ['Users'],
      summary: 'Verify Registration Email',
      description:
        'Verifies the email address for a newly registered user via the token from the verification email.',
    })
    .input(type({ token: type('string') })),
  postUtilsSortCollection: oc
    .route({
      method: 'POST',
      path: '/utils/sort/{collection}',
      tags: ['Utilities'],
      summary: 'Sort Items',
      description: 'Re-sort items in collection based on start and to value of item',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        'item?': type('number').describe('Primary key of item to move'),
        'to?': type('number').describe('Primary key of item where to move the current item to'),
      }),
    ),
  postUtilsImport: oc
    .route({
      method: 'POST',
      path: '/utils/import',
      tags: ['Utilities'],
      summary: 'Import Multiple Collections',
      description:
        'Import flat data for multiple related collections in a single request. Relations are resolved from the schema so collections are imported in dependency order and primary keys (and the foreign keys referencing them) are remapped. The payload is uploaded as a JSON file (`multipart/form-data`).',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'mode?': type("'add' | 'merge'"),
        'dryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dangerouslyAllowDelete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    )
    .output(
      type({
        'data?': type({
          'applied?': type('boolean').describe(
            'Whether the changes were committed. `false` for a dry run.',
          ),
          'mode?': "'add' | 'merge'",
          'collections?': type({
            '[string]': type({
              'existing?': type('string[]').describe(
                'Primary keys of pre-existing records that were matched and updated.',
              ),
              'new?': type('string[]').describe('Primary keys of newly created records.'),
              'deleted?': type('string[]').describe(
                'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
              ),
              'mapped?': type({}).describe(
                'Provided primary key -> new primary key, for records whose key was remapped.',
              ),
            }),
          }).describe('Per-collection summary of the changes made.'),
        }),
      }),
    ),
  postUtilsImportCollection: oc
    .route({
      method: 'POST',
      path: '/utils/import/{collection}',
      tags: ['Utilities'],
      summary: 'Import Items',
      description: 'Import multiple records from a JSON or CSV file into a collection.',
      successDescription:
        'Successful request (synchronous import completed, or background upload accepted)',
    })
    .input(
      type({
        collection: type('string'),
        'background?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
  postUtilsExportCollection: oc
    .route({
      method: 'POST',
      path: '/utils/export/{collection}',
      tags: ['Utilities'],
      summary: 'Export Items',
      description: 'Export a larger data set to a file in the File Library',
      successDescription: 'Successful request',
    })
    .input(
      type({
        collection: type('string'),
        format: type("'csv' | 'csv_utf8' | 'xml' | 'json' | 'yaml'").describe(
          'What file format to save the export to.',
        ),
        query: QuerySchema,
        'file?': FilesSchema.describe('Optional file metadata to apply to the created file.'),
      }),
    ),
  postUtilsCacheClear: oc.route({
    method: 'POST',
    path: '/utils/cache/clear',
    tags: ['Utilities'],
    summary: 'Clear Cache',
    description: 'Resets both the data and schema cache of Directus.',
    successDescription: 'Successful request',
  }),
  getUtilsRandomString: oc
    .route({
      method: 'GET',
      path: '/utils/random/string',
      tags: ['Utilities'],
      summary: 'Get a Random String',
      description: 'Returns a random string of given length.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'length?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'data?': 'string' })),
  getVersions: oc
    .route({
      method: 'GET',
      path: '/versions',
      tags: ['Versions'],
      summary: 'List Content Versions',
      description: 'Get all Content Versions.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'aggregate?': type({
          'count?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'countDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sum?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'sumDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avg?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'avgDistinct?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'min?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          'max?': type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type('string'),
              type('unknown')
                .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                .to('string[]'),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        }),
        'groupBy?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'deep?': type({}),
        'alias?': type({}),
        'export?': type("'csv' | 'csv_utf8' | 'json' | 'xml' | 'yaml'"),
        'backlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'meta?': type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type("'total_count' | 'filter_count'").array(),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      }),
    )
    .output(type({ 'data?': type(VersionsSchema).array(), 'meta?': MetadataSchema })),
  postVersions: oc
    .route({
      method: 'POST',
      path: '/versions',
      tags: ['Versions'],
      summary: 'Create Multiple Content Versions',
      description: 'Create multiple new Content Versions.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': VersionsSchema })),
  deleteVersions: oc.route({
    method: 'DELETE',
    path: '/versions',
    tags: ['Versions'],
    summary: 'Delete Multiple Content Versions',
    description: 'Delete multiple existing Content Versions.',
    successDescription: 'Successful request',
  }),
  patchVersions: oc
    .route({
      method: 'PATCH',
      path: '/versions',
      tags: ['Versions'],
      summary: 'Update Multiple Content Versions',
      description: 'Update multiple Content Versions at the same time.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'filter?': type({}),
        'search?': type('string'),
        'sort?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -1'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'data?': VersionsSchema,
        'keys?': type('string[]'),
      }),
    )
    .output(type({ 'data?': type(VersionsSchema).array() })),
  getVersionsId: oc
    .route({
      method: 'GET',
      path: '/versions/{id}',
      tags: ['Versions'],
      summary: 'Retrieve a Content Version',
      description: 'Retrieve a single Content Version by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': VersionsSchema })),
  deleteVersionsId: oc
    .route({
      method: 'DELETE',
      path: '/versions/{id}',
      tags: ['Versions'],
      summary: 'Delete a Content Version',
      description: 'Delete an existing Content Version.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') })),
  patchVersionsId: oc
    .route({
      method: 'PATCH',
      path: '/versions/{id}',
      tags: ['Versions'],
      summary: 'Update a Content Version',
      description: 'Update an existing Content Version.',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'fields?': type('unknown').pipe(
          (data) => {
            if (typeof data !== 'string') return data
            const text = data
            return text === '' ? [] : text.split(',')
          },
          type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        ),
      }),
    )
    .output(type({ 'data?': VersionsSchema })),
  postVersionsIdSave: oc
    .route({
      method: 'POST',
      path: '/versions/{id}/save',
      tags: ['Versions'],
      summary: 'Save to a Content Version',
      description: 'Save item changes to an existing Content Version.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') }))
    .output(type({})),
  getVersionsIdCompare: oc
    .route({
      method: 'GET',
      path: '/versions/{id}/compare',
      tags: ['Versions'],
      summary: 'Compare a Content Version',
      description: 'Compare an existing Content Version with the main version of the item.',
      successDescription: 'Successful request',
    })
    .input(type({ id: type('string') }))
    .output(type({ 'data?': type({}) })),
  postVersionsIdPromote: oc
    .route({
      method: 'POST',
      path: '/versions/{id}/promote',
      tags: ['Versions'],
      summary: 'Promote a Content Version',
      description:
        'Pass the current hash of the main version of the item (obtained from the `compare` endpoint) along with an optional array of field names of which the values are to be promoted (by default, all fields are selected).',
      successDescription: 'Successful request',
    })
    .input(
      type({
        id: type('string'),
        'mainHash?': type('string').describe(
          'Hash of the main version of the item to be promoted.',
        ),
        'fields?': type('string').describe(
          'Optional array of field names of which the values are to be promoted.',
        ),
      }),
    )
    .output(type({})),
}
