import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(ActivitySchema), meta: MetadataSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ActivitySchema }))),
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
      v.object({
        id: v.string(),
        key: v.optional(v.string()),
        transforms: v.optional(v.string()),
        download: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description("Email address of the user you're retrieving the access token for."),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password of the user.'),
          v.metadata({ examples: ['password'] }),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
          v.description(
            'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          ),
        ),
        otp: v.optional(
          v.pipe(v.string(), v.description("The user's one-time-password (if MFA is enabled).")),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              access_token: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJI...'] })),
              expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
              refresh_token: v.pipe(v.string(), v.metadata({ examples: ['yuOJkjdPXMd...'] })),
            }),
          ),
        }),
      ),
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
      v.object({
        refresh_token: v.optional(
          v.pipe(
            v.string(),
            v.description("JWT access token you want to refresh. This token can't be expired."),
            v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['json', 'cookie', 'session']), 'json'),
          v.description(
            'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              access_token: v.pipe(v.string(), v.metadata({ examples: ['eyJhbGciOiJI...'] })),
              expires: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [900] })),
              refresh_token: v.pipe(v.string(), v.metadata({ examples: ['Gy-caJMpmGTA...'] })),
            }),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          refresh_token: v.pipe(
            v.string(),
            v.description(
              "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
            ),
            v.metadata({ examples: ['eyJ0eXAiOiJKV...'] }),
          ),
          mode: v.pipe(
            v.picklist(['json', 'cookie', 'session']),
            v.description(
              'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
            ),
          ),
        }),
      ),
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
      v.object({
        email: v.pipe(
          v.string(),
          v.description("Email address of the user you're requesting a reset for."),
          v.metadata({ examples: ['admin@example.com'] }),
        ),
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
      v.object({
        token: v.pipe(
          v.string(),
          v.description('One-time use JWT token that is used to verify the user.'),
          v.metadata({ examples: ['eyJ0eXAiOiJKV1Qi...'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('New password for the user.'),
          v.metadata({ examples: ['password'] }),
        ),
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
    .output(
      v.partial(
        v.object({
          public: v.boolean(),
          data: v.pipe(v.array(v.string()), v.metadata({ examples: [['github', 'facebook']] })),
        }),
      ),
    ),
  getAuthOauthProvider: oc
    .route({
      method: 'GET',
      path: '/auth/oauth/{provider}',
      tags: ['Authentication'],
      summary: 'Authenticated using an OAuth provider',
      description: 'Start OAuth flow using the specified provider',
      successDescription: 'Successful request',
    })
    .input(v.object({ provider: v.string(), redirect: v.optional(v.string()) }))
    .output(
      v.partial(
        v.object({ public: v.boolean(), data: v.partial(v.object({ token: v.string() })) }),
      ),
    ),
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
      v.object({
        collection: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        version: v.optional(v.string()),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(v.object({})), meta: MetadataSchema }))),
  postItemsCollection: oc
    .route({
      method: 'POST',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Create an Item',
      description: 'Create a new item.',
      successDescription: 'Successful request',
    })
    .input(v.object({ collection: v.string() }))
    .output(v.object({})),
  deleteItemsCollection: oc
    .route({
      method: 'DELETE',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Delete Multiple Items',
      description: 'Delete multiple existing items.',
      successDescription: 'Successful request',
    })
    .input(v.object({ collection: v.string() })),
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
      v.object({
        collection: v.string(),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(v.object({})) }))),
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
      v.object({
        collection: v.string(),
        id: v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Incremental index of the item.'),
            v.metadata({ examples: [1] }),
          ),
          v.pipe(
            v.string(),
            v.description('Unique identifier of the item.'),
            v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
          ),
        ]),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        version: v.optional(v.string()),
        versionRaw: v.optional(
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
    .output(v.partial(v.object({ data: v.object({}) }))),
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
      v.object({
        collection: v.string(),
        id: v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Incremental index of the item.'),
            v.metadata({ examples: [1] }),
          ),
          v.pipe(
            v.string(),
            v.description('Unique identifier of the item.'),
            v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
          ),
        ]),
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
      v.object({
        collection: v.string(),
        id: v.union([
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description('Incremental index of the item.'),
            v.metadata({ examples: [1] }),
          ),
          v.pipe(
            v.string(),
            v.description('Unique identifier of the item.'),
            v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
          ),
        ]),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.object({}) }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PresetsSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection: v.pipe(
          v.string(),
          v.description('What collection this collection preset is used for.'),
          v.metadata({ examples: ['articles'] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            ),
            v.metadata({ examples: ['Highly rated articles'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        search: v.optional(
          v.pipe(
            v.string(),
            v.description('What the user searched for in search/filter in the header bar.'),
          ),
        ),
        filters: v.optional(
          v.array(
            v.partial(
              v.object({
                key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
                field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
              }),
            ),
          ),
        ),
        layout: v.optional(
          v.pipe(v.string(), v.description('Name of the view type that is used.')),
        ),
        layout_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            ),
          ),
        ),
        layout_options: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Options of the views. The properties in here are controlled by the layout.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PresetsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        keys: v.optional(v.array(v.string())),
        data: v.optional(
          v.object({
            collection: v.pipe(
              v.string(),
              v.description('What collection this collection preset is used for.'),
              v.metadata({ examples: ['articles'] }),
            ),
            title: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                ),
                v.metadata({ examples: ['Highly rated articles'] }),
              ),
            ),
            role: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            search: v.optional(
              v.pipe(
                v.string(),
                v.description('What the user searched for in search/filter in the header bar.'),
              ),
            ),
            filters: v.optional(
              v.array(
                v.partial(
                  v.object({
                    key: v.pipe(v.string(), v.metadata({ examples: ['aHKLAakdVghzD'] })),
                    field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                    operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                    value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
                  }),
                ),
              ),
            ),
            layout: v.optional(
              v.pipe(v.string(), v.description('Name of the view type that is used.')),
            ),
            layout_query: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
                ),
              ),
            ),
            layout_options: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Options of the views. The properties in here are controlled by the layout.',
                ),
              ),
            ),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PresetsSchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PresetsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection: v.pipe(
          v.string(),
          v.description('What collection this collection preset is used for.'),
          v.metadata({ examples: ['articles'] }),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            ),
            v.metadata({ examples: ['Highly rated articles'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            ),
          ),
        ),
        search_query: v.optional(
          v.pipe(
            v.string(),
            v.description('What the user searched for in search/filter in the header bar.'),
          ),
        ),
        filters: v.optional(
          v.array(
            v.partial(
              v.object({
                field: v.pipe(v.string(), v.metadata({ examples: ['rating'] })),
                operator: v.pipe(v.string(), v.metadata({ examples: ['gte'] })),
                value: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4.5] })),
              }),
            ),
          ),
        ),
        view_type: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the view type that is used. Defaults to tabular.'),
          ),
        ),
        view_query: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
            ),
          ),
        ),
        view_options: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Options of the views. The properties in here are controlled by the layout.',
            ),
          ),
        ),
        translation: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PresetsSchema }))),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'List Collections',
      description: 'Returns a list of the collections available in the project.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.array(CollectionsSchema) }))),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Collections'],
      summary: 'Create a Collection',
      description: 'Create a new collection in Directus.',
      successDescription: 'Successful request',
    })
    .input(v.union([v.any(), v.any()]))
    .output(v.partial(v.object({ data: CollectionsSchema }))),
  getCollectionsId: oc
    .route({
      method: 'GET',
      path: '/collections/{id}',
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description: 'Retrieves the details of a single collection.',
      successDescription: 'Successful request',
    })
    .input(v.object({ id: v.string() }))
    .output(v.partial(v.object({ data: CollectionsSchema }))),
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
    .input(v.object({ id: v.string() })),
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
      v.object({
        id: v.string(),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                icon: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Name of a Google Material Design Icon that's assigned to this collection.",
                  ),
                  v.metadata({ examples: ['people'] }),
                ),
                color: v.pipe(
                  v.nullable(v.string()),
                  v.description('Choose the color for the icon assigned to this collection.'),
                  v.metadata({ examples: ['#6644ff'] }),
                ),
                note: v.pipe(
                  v.nullable(v.string()),
                  v.description('A note describing the collection.'),
                  v.metadata({ examples: [null] }),
                ),
                display_template: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    'Text representation of how items from this collection are shown across the system.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                hidden: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not the collection is hidden from the navigation in the admin app.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                singleton: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the collection is treated as a single object.'),
                  v.metadata({ examples: [false] }),
                ),
                translation: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Key value pairs of how to show this collection's name in different languages in the admin app.",
                  ),
                  v.metadata({ examples: [null] }),
                ),
                versioning: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether or not Content Versioning is enabled for this collection.',
                  ),
                  v.metadata({ examples: [false] }),
                ),
                archive_field: v.pipe(
                  v.nullable(v.string()),
                  v.description('What field holds the archive value.'),
                  v.metadata({ examples: [null] }),
                ),
                archive_app_filter: v.pipe(
                  v.nullable(v.string()),
                  v.description('What value to use for "archived" items.'),
                  v.metadata({ examples: [null] }),
                ),
                archive_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('What value to use to "unarchive" items.'),
                  v.metadata({ examples: [null] }),
                ),
                unarchive_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('Whether or not to show the "archived" filter.'),
                  v.metadata({ examples: [null] }),
                ),
                sort_field: v.pipe(
                  v.nullable(v.string()),
                  v.description('The sort field in the collection.'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('Metadata of the collection.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CollectionsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CommentsSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection: v.pipe(
          v.string(),
          v.description('Which collection this collection comment is for.'),
          v.metadata({ examples: ['projects'] }),
        ),
        item: v.pipe(
          v.string(),
          v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
        ),
        comment: v.pipe(v.string(), v.metadata({ examples: ['A new comment'] })),
      }),
    )
    .output(v.partial(v.object({ data: CommentsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        keys: v.optional(v.array(v.string())),
        data: v.optional(
          v.object({
            collection: v.pipe(
              v.string(),
              v.description('Which collection this collection comment is for.'),
              v.metadata({ examples: ['projects'] }),
            ),
            item: v.optional(
              v.pipe(
                v.string(),
                v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
              ),
            ),
            comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['A new comment'] }))),
          }),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(CommentsSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: CommentsSchema }))),
  deleteCommentsId: oc
    .route({
      method: 'DELETE',
      path: '/comments/{id}',
      tags: ['Comments'],
      summary: 'Delete a Comment',
      description: 'Delete an existing comment.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection: v.pipe(
          v.string(),
          v.description('Which collection this comment is for.'),
          v.metadata({ examples: ['projects'] }),
        ),
        item: v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })),
        ),
        comment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['An updated comment'] }))),
      }),
    )
    .output(v.partial(v.object({ data: CommentsSchema }))),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.array(ExtensionsSchema) }))),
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
      v.object({
        name: v.string(),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ExtensionsSchema }))),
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
      v.object({
        bundle: v.string(),
        name: v.string(),
        meta: v.optional(
          v.pipe(
            v.partial(
              v.object({
                enabled: v.pipe(
                  v.boolean(),
                  v.description('Whether or not the extension is enabled.'),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: ExtensionsSchema }))),
  getFields: oc
    .route({
      method: 'GET',
      path: '/fields',
      tags: ['Fields'],
      summary: 'List All Fields',
      description: 'Returns a list of the fields available in the project.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.array(FieldsSchema) }))),
  getFieldsCollection: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}',
      tags: ['Fields'],
      summary: 'List Fields in Collection',
      description: 'Returns a list of the fields available in the given collection.',
      successDescription: 'Successful request',
    })
    .input(v.object({ collection: v.string() }))
    .output(v.partial(v.object({ data: v.array(FieldsSchema) }))),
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
      v.object({
        collection: v.string(),
        field: v.pipe(
          v.string(),
          v.description('Unique name of the field. Field name is unique within the collection.'),
          v.metadata({ examples: ['id'] }),
        ),
        type: v.pipe(
          v.string(),
          v.description('Directus specific data type. Used to cast values in the API.'),
          v.metadata({ examples: ['integer'] }),
        ),
        schema: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the field.'),
                  v.metadata({ examples: ['title'] }),
                ),
                table: v.pipe(
                  v.string(),
                  v.description('The collection of the field.'),
                  v.metadata({ examples: ['posts'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the field.'),
                  v.metadata({ examples: ['string'] }),
                ),
                default_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('The default value of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                max_length: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('The max length of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                is_nullable: v.pipe(
                  v.boolean(),
                  v.description('If the field is nullable.'),
                  v.metadata({ examples: [false] }),
                ),
                is_primary_key: v.pipe(
                  v.boolean(),
                  v.description('If the field is primary key.'),
                  v.metadata({ examples: [false] }),
                ),
                has_auto_increment: v.pipe(
                  v.boolean(),
                  v.description('If the field has auto increment.'),
                  v.metadata({ examples: [false] }),
                ),
                foreign_key_column: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related column from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                foreign_key_table: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related table from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                comment: v.pipe(
                  v.nullable(v.string()),
                  v.description('Comment as saved in the database.'),
                  v.metadata({ examples: [null] }),
                ),
                schema: v.pipe(
                  v.string(),
                  v.description('Database schema (pg only).'),
                  v.metadata({ examples: ['public'] }),
                ),
                foreign_key_schema: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related schema from the foreign key constraint (pg only).'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('The schema info.'),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Unique identifier for the field in the `directus_fields` collection.',
                    ),
                    v.metadata({ examples: [3] }),
                  ),
                  collection: v.pipe(
                    v.string(),
                    v.description('Unique name of the collection this field is in.'),
                    v.metadata({ examples: ['posts'] }),
                  ),
                  field: v.pipe(
                    v.string(),
                    v.description(
                      'Unique name of the field. Field name is unique within the collection.',
                    ),
                    v.metadata({ examples: ['title'] }),
                  ),
                  special: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description('Transformation flag for field'),
                    v.metadata({ examples: [null] }),
                  ),
                  'system-interface': v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What interface is used in the admin app to edit the value for this field.',
                    ),
                    v.metadata({ examples: ['primary-key'] }),
                  ),
                  options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the interface that's used. This format is based on the individual interface.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What display is used in the admin app to display the value for this field.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display_options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the display that's used. This format is based on the individual display.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  locked: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  readonly: v.pipe(
                    v.boolean(),
                    v.description('Prevents the user from editing the value in the field.'),
                    v.metadata({ examples: [false] }),
                  ),
                  hidden: v.pipe(
                    v.boolean(),
                    v.description('If this field should be hidden.'),
                    v.metadata({ examples: [true] }),
                  ),
                  sort: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Sort order of this field on the edit page of the admin app.'),
                    v.metadata({ examples: [1] }),
                  ),
                  width: v.pipe(
                    v.nullable(v.picklist(['half', 'half-left', 'half-right', 'full', 'fill'])),
                    v.description('Width of the field on the edit form.'),
                    v.metadata({ examples: [null] }),
                  ),
                  group: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('What field group this field is part of.'),
                    v.metadata({ examples: [null] }),
                  ),
                  translation: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  note: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                    ),
                    v.metadata({ examples: [''] }),
                  ),
                }),
              ),
            ),
            v.description('The meta info.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FieldsSchema }))),
  getFieldsCollectionId: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Retrieve a Field',
      description: 'Retrieves the details of a single field in a given collection.',
      successDescription: 'Successful request',
    })
    .input(v.object({ collection: v.string(), id: v.string() }))
    .output(v.partial(v.object({ data: FieldsSchema }))),
  deleteFieldsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Delete a Field',
      description: 'Delete an existing field.',
      successDescription: 'Successful request',
    })
    .input(v.object({ collection: v.string(), id: v.string() })),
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
      v.object({
        collection: v.string(),
        id: v.string(),
        field: v.optional(
          v.pipe(
            v.string(),
            v.description('Unique name of the field. Field name is unique within the collection.'),
            v.metadata({ examples: ['id'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.string(),
            v.description('Directus specific data type. Used to cast values in the API.'),
            v.metadata({ examples: ['integer'] }),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('The name of the field.'),
                  v.metadata({ examples: ['title'] }),
                ),
                table: v.pipe(
                  v.string(),
                  v.description('The collection of the field.'),
                  v.metadata({ examples: ['posts'] }),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('The type of the field.'),
                  v.metadata({ examples: ['string'] }),
                ),
                default_value: v.pipe(
                  v.nullable(v.string()),
                  v.description('The default value of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                max_length: v.pipe(
                  v.nullable(v.pipe(v.number(), v.integer())),
                  v.description('The max length of the field.'),
                  v.metadata({ examples: [null] }),
                ),
                is_nullable: v.pipe(
                  v.boolean(),
                  v.description('If the field is nullable.'),
                  v.metadata({ examples: [false] }),
                ),
                is_primary_key: v.pipe(
                  v.boolean(),
                  v.description('If the field is primary key.'),
                  v.metadata({ examples: [false] }),
                ),
                has_auto_increment: v.pipe(
                  v.boolean(),
                  v.description('If the field has auto increment.'),
                  v.metadata({ examples: [false] }),
                ),
                foreign_key_column: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related column from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                foreign_key_table: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related table from the foreign key constraint.'),
                  v.metadata({ examples: [null] }),
                ),
                comment: v.pipe(
                  v.nullable(v.string()),
                  v.description('Comment as saved in the database.'),
                  v.metadata({ examples: [null] }),
                ),
                schema: v.pipe(
                  v.string(),
                  v.description('Database schema (pg only).'),
                  v.metadata({ examples: ['public'] }),
                ),
                foreign_key_schema: v.pipe(
                  v.nullable(v.string()),
                  v.description('Related schema from the foreign key constraint (pg only).'),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.description('The schema info.'),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.nullable(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description(
                      'Unique identifier for the field in the `directus_fields` collection.',
                    ),
                    v.metadata({ examples: [3] }),
                  ),
                  collection: v.pipe(
                    v.string(),
                    v.description('Unique name of the collection this field is in.'),
                    v.metadata({ examples: ['posts'] }),
                  ),
                  field: v.pipe(
                    v.string(),
                    v.description(
                      'Unique name of the field. Field name is unique within the collection.',
                    ),
                    v.metadata({ examples: ['title'] }),
                  ),
                  special: v.pipe(
                    v.nullable(v.array(v.string())),
                    v.description('Transformation flag for field'),
                    v.metadata({ examples: [null] }),
                  ),
                  'system-interface': v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What interface is used in the admin app to edit the value for this field.',
                    ),
                    v.metadata({ examples: ['primary-key'] }),
                  ),
                  options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the interface that's used. This format is based on the individual interface.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'What display is used in the admin app to display the value for this field.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  display_options: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      "Options for the display that's used. This format is based on the individual display.",
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  locked: v.pipe(
                    v.boolean(),
                    v.description(
                      'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                    ),
                    v.metadata({ examples: [true] }),
                  ),
                  readonly: v.pipe(
                    v.boolean(),
                    v.description('Prevents the user from editing the value in the field.'),
                    v.metadata({ examples: [false] }),
                  ),
                  hidden: v.pipe(
                    v.boolean(),
                    v.description('If this field should be hidden.'),
                    v.metadata({ examples: [true] }),
                  ),
                  sort: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('Sort order of this field on the edit page of the admin app.'),
                    v.metadata({ examples: [1] }),
                  ),
                  width: v.pipe(
                    v.nullable(v.picklist(['half', 'half-left', 'half-right', 'full', 'fill'])),
                    v.description('Width of the field on the edit form.'),
                    v.metadata({ examples: [null] }),
                  ),
                  group: v.pipe(
                    v.nullable(v.pipe(v.number(), v.integer())),
                    v.description('What field group this field is part of.'),
                    v.metadata({ examples: [null] }),
                  ),
                  translation: v.pipe(
                    v.nullable(v.object({})),
                    v.description(
                      'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                    ),
                    v.metadata({ examples: [null] }),
                  ),
                  note: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                    ),
                    v.metadata({ examples: [''] }),
                  ),
                }),
              ),
            ),
            v.description('The meta info.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FieldsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FilesSchema), meta: MetadataSchema }))),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['Files'],
      summary: 'Create a File',
      description: 'Create a new file',
      successDescription: 'Successful request',
    })
    .input(v.partial(v.object({ data: v.string() })))
    .output(v.partial(v.object({ data: FilesSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(v.partial(v.object({ data: v.string() }))),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FilesSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FilesSchema }))),
  deleteFilesId: oc
    .route({
      method: 'DELETE',
      path: '/files/{id}',
      tags: ['Files'],
      summary: 'Delete a File',
      description: 'Delete an existing file.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
            ),
            v.metadata({ examples: ['User Avatar'] }),
          ),
        ),
        filename_download: v.optional(
          v.pipe(v.string(), v.description('Preferred filename when file is downloaded.')),
        ),
        description: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Description for the file.')),
        ),
        folder: v.optional(
          v.pipe(
            v.nullable(v.union([v.string(), FoldersSchema])),
            v.description('Virtual folder where this file resides in.'),
            v.metadata({ examples: [null] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              'Tags for the file. Is automatically populated based on Exif data for images.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FilesSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FlowsSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FlowsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(v.union([FlowsSchema])),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FlowsSchema) }))),
  getFlowsId: oc
    .route({
      method: 'GET',
      path: '/flows/{id}',
      tags: ['Flows'],
      summary: 'Retrieve a Flow',
      description: 'Retrieve a single flow by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    )
    .output(v.partial(v.object({ data: FlowsSchema }))),
  deleteFlowsId: oc
    .route({
      method: 'DELETE',
      path: '/flows/{id}',
      tags: ['Flows'],
      summary: 'Delete a Flow',
      description: 'Delete an existing flow',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FlowsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FoldersSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('Name of the folder.'),
          v.metadata({ examples: ['Amsterdam'] }),
        ),
        parent: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Unique identifier of the parent folder. This allows for nested folders.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FoldersSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Name of the folder.'),
              v.metadata({ examples: ['Amsterdam'] }),
            ),
            parent: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Unique identifier of the parent folder. This allows for nested folders.',
                ),
              ),
            ),
          }),
        ),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(FoldersSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FoldersSchema }))),
  deleteFoldersId: oc
    .route({
      method: 'DELETE',
      path: '/folders/{id}',
      tags: ['Folders'],
      summary: 'Delete a Folder',
      description: 'Delete an existing folder',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description("Name of the folder. Can't be null or empty.")),
        ),
        parent: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Unique identifier of the parent folder. This allows for nested folders.',
            ),
            v.metadata({ examples: [3] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: FoldersSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(OperationsSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OperationsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(v.union([OperationsSchema])),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(OperationsSchema) }))),
  getOperationsId: oc
    .route({
      method: 'GET',
      path: '/operations/{id}',
      tags: ['Operations'],
      summary: 'Retrieve an Operation',
      description: 'Retrieve a single operation by unique identifier.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    )
    .output(v.partial(v.object({ data: OperationsSchema }))),
  deleteOperationsId: oc
    .route({
      method: 'DELETE',
      path: '/operations/{id}',
      tags: ['Operations'],
      summary: 'Delete an Operation',
      description: 'Delete an existing operation',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: OperationsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PermissionsSchema), meta: MetadataSchema }))),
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
      v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.description('What collection this permission applies to.'),
            v.metadata({ examples: ['customers'] }),
          ),
          comment: v.pipe(
            v.picklist(['none', 'create', 'update', 'full']),
            v.description('If the user can post comments.'),
          ),
          create: v.pipe(
            v.picklist(['none', 'full']),
            v.description('If the user can create items.'),
          ),
          delete: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          explain: v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
          read: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
          role: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Unique identifier of the role this permission applies to.'),
            v.metadata({ examples: [3] }),
          ),
          read_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies read access for specific fields.'),
            v.metadata({ examples: [['featured_image']] }),
          ),
          status: v.pipe(v.string(), v.description('What status this permission applies to.')),
          status_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies specific statuses to be used.'),
          ),
          update: v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
          write_field_blacklist: v.pipe(
            v.array(v.string()),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: PermissionsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        keys: v.optional(v.array(v.string())),
        data: v.optional(
          v.partial(
            v.object({
              collection: v.pipe(
                v.string(),
                v.description('What collection this permission applies to.'),
                v.metadata({ examples: ['customers'] }),
              ),
              comment: v.pipe(
                v.picklist(['none', 'create', 'update', 'full']),
                v.description('If the user can post comments.'),
              ),
              create: v.pipe(
                v.picklist(['none', 'full']),
                v.description('If the user can create items.'),
              ),
              delete: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              explain: v.pipe(
                v.picklist(['none', 'create', 'update', 'always']),
                v.description(
                  'If the user is required to leave a comment explaining what was changed.',
                ),
              ),
              read: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can read items.'),
              ),
              role: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unique identifier of the role this permission applies to.'),
                v.metadata({ examples: [3] }),
              ),
              read_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies read access for specific fields.'),
                v.metadata({ examples: [['featured_image']] }),
              ),
              status: v.pipe(v.string(), v.description('What status this permission applies to.')),
              status_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies specific statuses to be used.'),
              ),
              update: v.pipe(
                v.picklist(['none', 'mine', 'role', 'full']),
                v.description('If the user can update items.'),
              ),
              write_field_blacklist: v.pipe(
                v.array(v.string()),
                v.description('Explicitly denies write access for specific fields.'),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(PermissionsSchema) }))),
  getPermissionsMe: oc
    .route({
      method: 'GET',
      path: '/permissions/me',
      tags: ['Permissions'],
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.array(PermissionsSchema) }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PermissionsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        collection: v.optional(
          v.pipe(v.object({}), v.description('What collection this permission applies to.')),
        ),
        comment: v.optional(
          v.pipe(
            v.picklist(['none', 'create', 'update']),
            v.description('If the user can post comments. `full`.'),
          ),
        ),
        create: v.optional(
          v.pipe(v.picklist(['none', 'full']), v.description('If the user can create items.')),
        ),
        delete: v.optional(
          v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
        ),
        explain: v.optional(
          v.pipe(
            v.picklist(['none', 'create', 'update', 'always']),
            v.description(
              'If the user is required to leave a comment explaining what was changed.',
            ),
          ),
        ),
        read: v.optional(
          v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can read items.'),
          ),
        ),
        read_field_blacklist: v.optional(
          v.pipe(v.object({}), v.description('Explicitly denies read access for specific fields.')),
        ),
        role: v.optional(
          v.pipe(
            v.object({}),
            v.description('Unique identifier of the role this permission applies to.'),
          ),
        ),
        status: v.optional(
          v.pipe(v.object({}), v.description('What status this permission applies to.')),
        ),
        status_blacklist: v.optional(
          v.pipe(v.object({}), v.description('Explicitly denies specific statuses to be used.')),
        ),
        update: v.optional(
          v.pipe(
            v.picklist(['none', 'mine', 'role', 'full']),
            v.description('If the user can update items.'),
          ),
        ),
        write_field_blacklist: v.optional(
          v.pipe(
            v.object({}),
            v.description('Explicitly denies write access for specific fields.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: PermissionsSchema }))),
  getRelations: oc
    .route({
      method: 'GET',
      path: '/relations',
      tags: ['Relations'],
      summary: 'List Relations',
      description: 'List the relations.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.array(RelationsSchema) }))),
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
      v.partial(
        v.object({
          collection_many: v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
            v.metadata({ examples: ['articles'] }),
          ),
          collection_one: v.pipe(
            v.string(),
            v.description('Collection on the _one_ side of the relationship.'),
            v.metadata({ examples: ['authors'] }),
          ),
          field_many: v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
            v.metadata({ examples: ['author'] }),
          ),
          field_one: v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
          junction_field: v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        }),
      ),
    )
    .output(v.partial(v.object({ data: RelationsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RelationsSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        collection_many: v.optional(
          v.pipe(
            v.string(),
            v.description('Collection that has the field that holds the foreign key.'),
          ),
        ),
        collection_one: v.optional(
          v.pipe(v.string(), v.description('Collection on the _one_ side of the relationship.')),
        ),
        field_many: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Foreign key. Field that holds the primary key of the related collection.',
            ),
          ),
        ),
        field_one: v.optional(
          v.pipe(
            v.string(),
            v.description('Alias column that serves as the _one_ side of the relationship.'),
            v.metadata({ examples: ['books'] }),
          ),
        ),
        junction_field: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Field on the junction table that holds the primary key of the related collection.',
            ),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RelationsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RevisionsSchema), meta: MetadataSchema }))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RevisionsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RolesSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the role.'))),
        enforce_tfa: v.optional(
          v.pipe(v.boolean(), v.description('Whether or not this role enforces the use of 2FA.')),
        ),
        external_id: v.optional(
          v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
        ),
        ip_access: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
        ),
        module_listing: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the role.'),
            v.metadata({ examples: ['Interns'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RolesSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        keys: v.optional(v.array(v.string())),
        data: v.optional(
          v.partial(
            v.object({
              description: v.pipe(v.string(), v.description('Description of the role.')),
              enforce_tfa: v.pipe(
                v.boolean(),
                v.description('Whether or not this role enforces the use of 2FA.'),
              ),
              external_id: v.pipe(
                v.string(),
                v.description('ID used with external services in SCIM.'),
              ),
              ip_access: v.pipe(
                v.array(v.string()),
                v.description(
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
                ),
              ),
              module_listing: v.pipe(
                v.string(),
                v.description('Custom override for the admin app module bar navigation.'),
              ),
              name: v.pipe(
                v.string(),
                v.description('Name of the role.'),
                v.metadata({ examples: ['Interns'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(RolesSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: RolesSchema }))),
  deleteRolesId: oc
    .route({
      method: 'DELETE',
      path: '/roles/{id}',
      tags: ['Roles'],
      summary: 'Delete a Role',
      description: 'Delete an existing role',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        description: v.optional(v.pipe(v.string(), v.description('Description of the role.'))),
        enforce_tfa: v.optional(
          v.pipe(v.boolean(), v.description('Whether or not this role enforces the use of 2FA.')),
        ),
        external_id: v.optional(
          v.pipe(v.string(), v.description('ID used with external services in SCIM.')),
        ),
        ip_access: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
            ),
          ),
        ),
        module_listing: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom override for the admin app module bar navigation.'),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('Name of the role.'))),
      }),
    )
    .output(v.partial(v.object({ data: RolesSchema }))),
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
      v.object({
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        includeCollections: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        excludeCollections: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SchemaSchema }))),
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
    .input(v.partial(v.object({ data: DiffSchema }))),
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
      v.object({
        force: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        mode: v.optional(v.optional(v.picklist(['merge', 'mirror']), 'mirror')),
        data: v.optional(SchemaSchema),
      }),
    )
    .output(v.partial(v.object({ data: DiffSchema }))),
  getServerInfo: oc
    .route({
      method: 'GET',
      path: '/server/info',
      tags: ['Server'],
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: v.object({}) }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: SettingsSchema }))),
  patchSettings: oc
    .route({
      method: 'PATCH',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Update Settings',
      description: 'Update the settings',
      successDescription: 'Successful request',
    })
    .input(v.object({}))
    .output(v.partial(v.object({ data: SettingsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(UsersSchema), meta: MetadataSchema }))),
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
    .output(v.partial(v.object({ data: UsersSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(UsersSchema),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(UsersSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UsersSchema }))),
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
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description('First name of the user.'),
            v.metadata({ examples: ['Admin'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Last name of the user.'),
            v.metadata({ examples: ['User'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.pipe(v.string(), v.email()),
            v.description('Unique email address for the user.'),
            v.metadata({ examples: ['admin@example.com'] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.description('Password of the user.'))),
        location: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The user's location."),
            v.metadata({ examples: [null] }),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The user's title."),
            v.metadata({ examples: [null] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The user's description."),
            v.metadata({ examples: [null] }),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(v.string())),
            v.description("The user's tags."),
            v.metadata({ examples: [null] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.nullable(v.union([v.string(), FilesSchema])),
            v.description("The user's avatar."),
            v.metadata({ examples: [null] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description("The user's language used in Directus."),
            v.metadata({ examples: ['en-US'] }),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.picklist(['light', 'dark', 'auto']),
            v.description('What theme the user is using.'),
            v.metadata({ examples: ['auto'] }),
          ),
        ),
        tfa_secret: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("The 2FA secret string that's used to generate one time passwords."),
            v.metadata({ examples: [null] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'invited', 'draft', 'suspended', 'deleted']),
            v.description('Status of the user.'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        role: v.optional(
          v.pipe(
            v.union([v.string(), RolesSchema]),
            v.description('Unique identifier of the role of this user.'),
            v.metadata({ examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'] }),
          ),
        ),
        token: v.optional(
          v.pipe(v.nullable(v.string()), v.description('Static token for the user.')),
        ),
        last_access: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('When this user used the API last.'),
            v.metadata({ examples: ['2020-05-31T14:32:37Z'] }),
          ),
        ),
        last_page: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Last page that the user was on.'),
            v.metadata({ examples: ['/my-project/settings/collections/a'] }),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.object({}) }))),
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
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.partial(
        v.object({
          email: v.pipe(
            v.string(),
            v.description(
              'Email address or array of email addresses of the to-be-invited user(s).',
            ),
          ),
        }),
      ),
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
      v.partial(
        v.object({
          token: v.pipe(
            v.string(),
            v.description('Accept invite token.'),
            v.metadata({ examples: ['eyJh...KmUk'] }),
          ),
          password: v.pipe(
            v.string(),
            v.description('Password of the user.'),
            v.metadata({ examples: ['d1r3ctu5'] }),
          ),
        }),
      ),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: UsersSchema }))),
  patchUsersMe: oc
    .route({
      method: 'PATCH',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Update Current User',
      description: 'Update the currently authenticated user.',
      successDescription: 'Successful request',
    })
    .output(v.partial(v.object({ data: UsersSchema }))),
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
      v.object({
        secret: v.pipe(
          v.string(),
          v.description('The secret from the tfa/generate endpoint.'),
          v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
        ),
        otp: v.pipe(
          v.string(),
          v.description("One-time-password from the user's authenticator app."),
          v.metadata({ examples: ['123456'] }),
        ),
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
      v.partial(
        v.object({
          password: v.pipe(
            v.string(),
            v.description(
              "The user's current password. Required when using the default authentication provider.",
            ),
            v.metadata({ examples: ['password'] }),
          ),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              secret: v.pipe(
                v.string(),
                v.description('Base32-encoded TOTP secret to store in the authenticator app.'),
                v.metadata({ examples: ['JBSWY3DPEHPK3PXP'] }),
              ),
              otpauth_url: v.pipe(
                v.string(),
                v.description('OTPauth URI for QR code generation.'),
                v.metadata({
                  examples: [
                    'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
                  ],
                }),
              ),
            }),
          ),
        }),
      ),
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
    .input(
      v.partial(
        v.object({
          last_page: v.pipe(v.string(), v.description('Path of the page you used last.')),
        }),
      ),
    ),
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
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('Email address of the new user.'),
          v.metadata({ examples: ['user@example.com'] }),
        ),
        password: v.pipe(
          v.string(),
          v.description('Password for the new user.'),
          v.metadata({ examples: ['password'] }),
        ),
        first_name: v.optional(
          v.pipe(
            v.string(),
            v.description('First name of the new user.'),
            v.metadata({ examples: ['Jane'] }),
          ),
        ),
        last_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Last name of the new user.'),
            v.metadata({ examples: ['Doe'] }),
          ),
        ),
        verification_url: v.optional(
          v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('Custom URL for the email verification link.'),
            v.metadata({ examples: ['https://example.com/verify'] }),
          ),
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
    .input(v.object({ token: v.string() })),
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
      v.object({
        collection: v.string(),
        item: v.optional(v.pipe(v.number(), v.description('Primary key of item to move'))),
        to: v.optional(
          v.pipe(
            v.number(),
            v.description('Primary key of item where to move the current item to'),
          ),
        ),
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
      v.object({
        mode: v.optional(v.optional(v.picklist(['add', 'merge']), 'add')),
        dryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        dangerouslyAllowDelete: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          data: v.partial(
            v.object({
              applied: v.pipe(
                v.boolean(),
                v.description('Whether the changes were committed. `false` for a dry run.'),
              ),
              mode: v.picklist(['add', 'merge']),
              collections: v.pipe(
                v.record(
                  v.string(),
                  v.partial(
                    v.object({
                      existing: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Primary keys of pre-existing records that were matched and updated.',
                        ),
                      ),
                      new: v.pipe(
                        v.array(v.string()),
                        v.description('Primary keys of newly created records.'),
                      ),
                      deleted: v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                        ),
                      ),
                      mapped: v.pipe(
                        v.object({}),
                        v.description(
                          'Provided primary key -> new primary key, for records whose key was remapped.',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Per-collection summary of the changes made.'),
              ),
            }),
          ),
        }),
      ),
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
      v.object({
        collection: v.string(),
        background: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        collection: v.string(),
        format: v.pipe(
          v.picklist(['csv', 'csv_utf8', 'xml', 'json', 'yaml']),
          v.description('What file format to save the export to.'),
        ),
        query: QuerySchema,
        file: v.optional(
          v.pipe(
            FilesSchema,
            v.description('Optional file metadata to apply to the created file.'),
          ),
        ),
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
      v.object({
        length: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    )
    .output(
      v.partial(v.object({ data: v.pipe(v.string(), v.metadata({ examples: ['1>M3+4oh.S'] })) })),
    ),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        aggregate: v.optional(
          v.partial(
            v.object({
              count: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              countDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sum: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              sumDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avg: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              avgDistinct: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              min: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
              max: v.union([
                v.string(),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.string()),
                ),
              ]),
            }),
          ),
        ),
        groupBy: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        deep: v.optional(v.object({})),
        alias: v.optional(v.object({})),
        export: v.optional(v.picklist(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
        backlink: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        meta: v.optional(
          v.union([
            v.string(),
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.picklist(['total_count', 'filter_count'])),
            ),
          ]),
        ),
      }),
    )
    .output(v.partial(v.object({ data: v.array(VersionsSchema), meta: MetadataSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: VersionsSchema }))),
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
      v.object({
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        filter: v.optional(v.object({})),
        search: v.optional(v.string()),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-1),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
        ),
        data: v.optional(v.union([VersionsSchema])),
        keys: v.optional(v.array(v.string())),
      }),
    )
    .output(v.partial(v.object({ data: v.array(VersionsSchema) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: VersionsSchema }))),
  deleteVersionsId: oc
    .route({
      method: 'DELETE',
      path: '/versions/{id}',
      tags: ['Versions'],
      summary: 'Delete a Content Version',
      description: 'Delete an existing Content Version.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    ),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        fields: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({ data: VersionsSchema }))),
  postVersionsIdSave: oc
    .route({
      method: 'POST',
      path: '/versions/{id}/save',
      tags: ['Versions'],
      summary: 'Save to a Content Version',
      description: 'Save item changes to an existing Content Version.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    )
    .output(v.partial(v.object({}))),
  getVersionsIdCompare: oc
    .route({
      method: 'GET',
      path: '/versions/{id}/compare',
      tags: ['Versions'],
      summary: 'Compare a Content Version',
      description: 'Compare an existing Content Version with the main version of the item.',
      successDescription: 'Successful request',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
      }),
    )
    .output(v.partial(v.object({ data: v.object({}) }))),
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
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] })),
        mainHash: v.optional(
          v.pipe(v.string(), v.description('Hash of the main version of the item to be promoted.')),
        ),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.description('Optional array of field names of which the values are to be promoted.'),
          ),
        ),
      }),
    )
    .output(v.partial(v.object({}))),
}
