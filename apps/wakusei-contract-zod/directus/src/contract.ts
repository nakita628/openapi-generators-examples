import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(ActivitySchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ActivitySchema.exactOptional() })),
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
      z.object({
        id: z.string(),
        key: z.string().exactOptional(),
        transforms: z.string().exactOptional(),
        download: z.stringbool().exactOptional(),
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
      z.object({
        email: z
          .string()
          .meta({
            description: "Email address of the user you're retrieving the access token for.",
            examples: ['admin@example.com'],
          }),
        password: z.string().meta({ description: 'Password of the user.', examples: ['password'] }),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .default('json')
          .meta({
            description:
              'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
        otp: z
          .string()
          .meta({ description: "The user's one-time-password (if MFA is enabled)." })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            access_token: z
              .string()
              .meta({ examples: ['eyJhbGciOiJI...'] })
              .exactOptional(),
            expires: z
              .int()
              .meta({ examples: [900] })
              .exactOptional(),
            refresh_token: z
              .string()
              .meta({ examples: ['yuOJkjdPXMd...'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        refresh_token: z
          .string()
          .meta({
            description: "JWT access token you want to refresh. This token can't be expired.",
            examples: ['eyJ0eXAiOiJKV...'],
          })
          .exactOptional(),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .default('json')
          .meta({
            description:
              'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            access_token: z
              .string()
              .meta({ examples: ['eyJhbGciOiJI...'] })
              .exactOptional(),
            expires: z
              .int()
              .meta({ examples: [900] })
              .exactOptional(),
            refresh_token: z
              .string()
              .meta({ examples: ['Gy-caJMpmGTA...'] })
              .exactOptional(),
          })
          .exactOptional(),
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
      z.object({
        refresh_token: z
          .string()
          .meta({
            description:
              "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
            examples: ['eyJ0eXAiOiJKV...'],
          })
          .exactOptional(),
        mode: z
          .enum(['json', 'cookie', 'session'])
          .meta({
            description:
              'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
          })
          .exactOptional(),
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
      z.object({
        email: z
          .string()
          .meta({
            description: "Email address of the user you're requesting a reset for.",
            examples: ['admin@example.com'],
          }),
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
      z.object({
        token: z
          .string()
          .meta({
            description: 'One-time use JWT token that is used to verify the user.',
            examples: ['eyJ0eXAiOiJKV1Qi...'],
          }),
        password: z
          .string()
          .meta({ description: 'New password for the user.', examples: ['password'] }),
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
      z.object({
        public: z.boolean().exactOptional(),
        data: z
          .array(z.string())
          .meta({ examples: [['github', 'facebook']] })
          .exactOptional(),
      }),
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
    .input(z.object({ provider: z.string(), redirect: z.string().exactOptional() }))
    .output(
      z.object({
        public: z.boolean().exactOptional(),
        data: z.object({ token: z.string().exactOptional() }).exactOptional(),
      }),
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
      z.object({
        collection: z.string(),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        version: z.string().exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(z.object({})).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
  postItemsCollection: oc
    .route({
      method: 'POST',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Create an Item',
      description: 'Create a new item.',
      successDescription: 'Successful request',
    })
    .input(z.object({ collection: z.string() }))
    .output(z.object({})),
  deleteItemsCollection: oc
    .route({
      method: 'DELETE',
      path: '/items/{collection}',
      tags: ['Items'],
      summary: 'Delete Multiple Items',
      description: 'Delete multiple existing items.',
      successDescription: 'Successful request',
    })
    .input(z.object({ collection: z.string() })),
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
      z.object({
        collection: z.string(),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(z.object({})).exactOptional() })),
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
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
        ]),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        version: z.string().exactOptional(),
        versionRaw: z.stringbool().default(false).exactOptional(),
      }),
    )
    .output(z.object({ data: z.object({}).exactOptional() })),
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
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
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
      z.object({
        collection: z.string(),
        id: z.union([
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .meta({ description: 'Incremental index of the item.', examples: [1] }),
          z
            .string()
            .meta({
              description: 'Unique identifier of the item.',
              examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'],
            }),
        ]),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.object({}).exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PresetsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        collection: z
          .string()
          .meta({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
        title: z
          .string()
          .meta({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          })
          .exactOptional(),
        role: z
          .string()
          .meta({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
            examples: [null],
          })
          .exactOptional(),
        search: z
          .string()
          .meta({ description: 'What the user searched for in search/filter in the header bar.' })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              key: z
                .string()
                .meta({ examples: ['aHKLAakdVghzD'] })
                .exactOptional(),
              field: z
                .string()
                .meta({ examples: ['rating'] })
                .exactOptional(),
              operator: z
                .string()
                .meta({ examples: ['gte'] })
                .exactOptional(),
              value: z
                .int()
                .meta({ examples: [4.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        layout: z
          .string()
          .meta({ description: 'Name of the view type that is used.' })
          .exactOptional(),
        layout_query: z
          .string()
          .meta({
            description:
              "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          })
          .exactOptional(),
        layout_options: z
          .string()
          .meta({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PresetsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'What collection this collection preset is used for.',
                examples: ['articles'],
              }),
            title: z
              .string()
              .meta({
                description:
                  'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
                examples: ['Highly rated articles'],
              })
              .exactOptional(),
            role: z
              .string()
              .meta({
                description:
                  'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
                examples: [null],
              })
              .exactOptional(),
            search: z
              .string()
              .meta({
                description: 'What the user searched for in search/filter in the header bar.',
              })
              .exactOptional(),
            filters: z
              .array(
                z.object({
                  key: z
                    .string()
                    .meta({ examples: ['aHKLAakdVghzD'] })
                    .exactOptional(),
                  field: z
                    .string()
                    .meta({ examples: ['rating'] })
                    .exactOptional(),
                  operator: z
                    .string()
                    .meta({ examples: ['gte'] })
                    .exactOptional(),
                  value: z
                    .int()
                    .meta({ examples: [4.5] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
            layout: z
              .string()
              .meta({ description: 'Name of the view type that is used.' })
              .exactOptional(),
            layout_query: z
              .string()
              .meta({
                description:
                  "Layout query that's saved per layout type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
              })
              .exactOptional(),
            layout_options: z
              .string()
              .meta({
                description:
                  'Options of the views. The properties in here are controlled by the layout.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PresetsSchema).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PresetsSchema.exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        collection: z
          .string()
          .meta({
            description: 'What collection this collection preset is used for.',
            examples: ['articles'],
          }),
        title: z
          .string()
          .meta({
            description:
              'Name for the bookmark. If this is set, the collection preset will be considered to be a bookmark.',
            examples: ['Highly rated articles'],
          })
          .exactOptional(),
        role: z
          .int()
          .meta({
            description:
              'The unique identifier of a role in the platform. If user is null, this will be used to apply the collection preset or bookmark for all users in the role.',
          })
          .exactOptional(),
        search_query: z
          .string()
          .meta({ description: 'What the user searched for in search/filter in the header bar.' })
          .exactOptional(),
        filters: z
          .array(
            z.object({
              field: z
                .string()
                .meta({ examples: ['rating'] })
                .exactOptional(),
              operator: z
                .string()
                .meta({ examples: ['gte'] })
                .exactOptional(),
              value: z
                .int()
                .meta({ examples: [4.5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        view_type: z
          .string()
          .meta({ description: 'Name of the view type that is used. Defaults to tabular.' })
          .exactOptional(),
        view_query: z
          .string()
          .meta({
            description:
              "View query that's saved per view type. Controls what data is fetched on load. These follow the same format as the JS SDK parameters.",
          })
          .exactOptional(),
        view_options: z
          .string()
          .meta({
            description:
              'Options of the views. The properties in here are controlled by the layout.',
          })
          .exactOptional(),
        translation: z
          .object({})
          .meta({
            description:
              'Key value pair of language-translation. Can be used to translate the bookmark title in multiple languages.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PresetsSchema.exactOptional() })),
  getCollections: oc
    .route({
      method: 'GET',
      path: '/collections',
      tags: ['Collections'],
      summary: 'List Collections',
      description: 'Returns a list of the collections available in the project.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.array(CollectionsSchema).exactOptional() })),
  postCollections: oc
    .route({
      method: 'POST',
      path: '/collections',
      tags: ['Collections'],
      summary: 'Create a Collection',
      description: 'Create a new collection in Directus.',
      successDescription: 'Successful request',
    })
    .input(z.union([z.any(), z.any()]))
    .output(z.object({ data: CollectionsSchema.exactOptional() })),
  getCollectionsId: oc
    .route({
      method: 'GET',
      path: '/collections/{id}',
      tags: ['Collections'],
      summary: 'Retrieve a Collection',
      description: 'Retrieves the details of a single collection.',
      successDescription: 'Successful request',
    })
    .input(z.object({ id: z.string() }))
    .output(z.object({ data: CollectionsSchema.exactOptional() })),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        meta: z
          .object({
            icon: z
              .string()
              .nullable()
              .meta({
                description:
                  "Name of a Google Material Design Icon that's assigned to this collection.",
                examples: ['people'],
              })
              .exactOptional(),
            color: z
              .string()
              .nullable()
              .meta({
                description: 'Choose the color for the icon assigned to this collection.',
                examples: ['#6644ff'],
              })
              .exactOptional(),
            note: z
              .string()
              .nullable()
              .meta({ description: 'A note describing the collection.', examples: [null] })
              .exactOptional(),
            display_template: z
              .string()
              .nullable()
              .meta({
                description:
                  'Text representation of how items from this collection are shown across the system.',
                examples: [null],
              })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({
                description:
                  'Whether or not the collection is hidden from the navigation in the admin app.',
                examples: [false],
              })
              .exactOptional(),
            singleton: z
              .boolean()
              .meta({
                description: 'Whether or not the collection is treated as a single object.',
                examples: [false],
              })
              .exactOptional(),
            translation: z
              .string()
              .nullable()
              .meta({
                description:
                  "Key value pairs of how to show this collection's name in different languages in the admin app.",
                examples: [null],
              })
              .exactOptional(),
            versioning: z
              .boolean()
              .meta({
                description: 'Whether or not Content Versioning is enabled for this collection.',
                examples: [false],
              })
              .exactOptional(),
            archive_field: z
              .string()
              .nullable()
              .meta({ description: 'What field holds the archive value.', examples: [null] })
              .exactOptional(),
            archive_app_filter: z
              .string()
              .nullable()
              .meta({ description: 'What value to use for "archived" items.', examples: [null] })
              .exactOptional(),
            archive_value: z
              .string()
              .nullable()
              .meta({ description: 'What value to use to "unarchive" items.', examples: [null] })
              .exactOptional(),
            unarchive_value: z
              .string()
              .nullable()
              .meta({
                description: 'Whether or not to show the "archived" filter.',
                examples: [null],
              })
              .exactOptional(),
            sort_field: z
              .string()
              .nullable()
              .meta({ description: 'The sort field in the collection.', examples: [null] })
              .exactOptional(),
          })
          .meta({ description: 'Metadata of the collection.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CollectionsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(CommentsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        collection: z
          .string()
          .meta({
            description: 'Which collection this collection comment is for.',
            examples: ['projects'],
          }),
        item: z.string().meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] }),
        comment: z.string().meta({ examples: ['A new comment'] }),
      }),
    )
    .output(z.object({ data: CommentsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'Which collection this collection comment is for.',
                examples: ['projects'],
              }),
            item: z
              .string()
              .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
              .exactOptional(),
            comment: z
              .string()
              .meta({ examples: ['A new comment'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(CommentsSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommentsSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        collection: z
          .string()
          .meta({ description: 'Which collection this comment is for.', examples: ['projects'] }),
        item: z
          .string()
          .meta({ examples: ['81dfa7e0-56d2-471f-b96a-1cf8a62bdf28'] })
          .exactOptional(),
        comment: z
          .string()
          .meta({ examples: ['An updated comment'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: CommentsSchema.exactOptional() })),
  getExtensions: oc
    .route({
      method: 'GET',
      path: '/extensions',
      tags: ['Extensions'],
      summary: 'List Extensions',
      description: 'List the installed extensions and their configuration in the project.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.array(ExtensionsSchema).exactOptional() })),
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
      z.object({
        name: z.string(),
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ExtensionsSchema.exactOptional() })),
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
      z.object({
        bundle: z.string(),
        name: z.string(),
        meta: z
          .object({
            enabled: z
              .boolean()
              .meta({ description: 'Whether or not the extension is enabled.', examples: [true] })
              .exactOptional(),
          })
          .meta({
            description:
              'Directus metadata for the extension. Where the configuration for the extension in the current project is stored.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: ExtensionsSchema.exactOptional() })),
  getFields: oc
    .route({
      method: 'GET',
      path: '/fields',
      tags: ['Fields'],
      summary: 'List All Fields',
      description: 'Returns a list of the fields available in the project.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.array(FieldsSchema).exactOptional() })),
  getFieldsCollection: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}',
      tags: ['Fields'],
      summary: 'List Fields in Collection',
      description: 'Returns a list of the fields available in the given collection.',
      successDescription: 'Successful request',
    })
    .input(z.object({ collection: z.string() }))
    .output(z.object({ data: z.array(FieldsSchema).exactOptional() })),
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
      z.object({
        collection: z.string(),
        field: z
          .string()
          .meta({
            description: 'Unique name of the field. Field name is unique within the collection.',
            examples: ['id'],
          }),
        type: z
          .string()
          .meta({
            description: 'Directus specific data type. Used to cast values in the API.',
            examples: ['integer'],
          }),
        schema: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the field.', examples: ['title'] })
              .exactOptional(),
            table: z
              .string()
              .meta({ description: 'The collection of the field.', examples: ['posts'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the field.', examples: ['string'] })
              .exactOptional(),
            default_value: z
              .string()
              .nullable()
              .meta({ description: 'The default value of the field.', examples: [null] })
              .exactOptional(),
            max_length: z
              .int()
              .nullable()
              .meta({ description: 'The max length of the field.', examples: [null] })
              .exactOptional(),
            is_nullable: z
              .boolean()
              .meta({ description: 'If the field is nullable.', examples: [false] })
              .exactOptional(),
            is_primary_key: z
              .boolean()
              .meta({ description: 'If the field is primary key.', examples: [false] })
              .exactOptional(),
            has_auto_increment: z
              .boolean()
              .meta({ description: 'If the field has auto increment.', examples: [false] })
              .exactOptional(),
            foreign_key_column: z
              .string()
              .nullable()
              .meta({
                description: 'Related column from the foreign key constraint.',
                examples: [null],
              })
              .exactOptional(),
            foreign_key_table: z
              .string()
              .nullable()
              .meta({
                description: 'Related table from the foreign key constraint.',
                examples: [null],
              })
              .exactOptional(),
            comment: z
              .string()
              .nullable()
              .meta({ description: 'Comment as saved in the database.', examples: [null] })
              .exactOptional(),
            schema: z
              .string()
              .meta({ description: 'Database schema (pg only).', examples: ['public'] })
              .exactOptional(),
            foreign_key_schema: z
              .string()
              .nullable()
              .meta({
                description: 'Related schema from the foreign key constraint (pg only).',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ description: 'The schema info.' })
          .exactOptional(),
        meta: z
          .object({
            id: z
              .int()
              .meta({
                description: 'Unique identifier for the field in the `directus_fields` collection.',
                examples: [3],
              })
              .exactOptional(),
            collection: z
              .string()
              .meta({
                description: 'Unique name of the collection this field is in.',
                examples: ['posts'],
              })
              .exactOptional(),
            field: z
              .string()
              .meta({
                description:
                  'Unique name of the field. Field name is unique within the collection.',
                examples: ['title'],
              })
              .exactOptional(),
            special: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Transformation flag for field', examples: [null] })
              .exactOptional(),
            'system-interface': z
              .string()
              .nullable()
              .meta({
                description:
                  'What interface is used in the admin app to edit the value for this field.',
                examples: ['primary-key'],
              })
              .exactOptional(),
            options: z
              .object({})
              .nullable()
              .meta({
                description:
                  "Options for the interface that's used. This format is based on the individual interface.",
                examples: [null],
              })
              .exactOptional(),
            display: z
              .string()
              .nullable()
              .meta({
                description:
                  'What display is used in the admin app to display the value for this field.',
                examples: [null],
              })
              .exactOptional(),
            display_options: z
              .object({})
              .nullable()
              .meta({
                description:
                  "Options for the display that's used. This format is based on the individual display.",
                examples: [null],
              })
              .exactOptional(),
            locked: z
              .boolean()
              .meta({
                description:
                  'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                examples: [true],
              })
              .exactOptional(),
            readonly: z
              .boolean()
              .meta({
                description: 'Prevents the user from editing the value in the field.',
                examples: [false],
              })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({ description: 'If this field should be hidden.', examples: [true] })
              .exactOptional(),
            sort: z
              .int()
              .nullable()
              .meta({
                description: 'Sort order of this field on the edit page of the admin app.',
                examples: [1],
              })
              .exactOptional(),
            width: z
              .enum(['half', 'half-left', 'half-right', 'full', 'fill'])
              .nullable()
              .meta({ description: 'Width of the field on the edit form.', examples: [null] })
              .exactOptional(),
            group: z
              .int()
              .nullable()
              .meta({ description: 'What field group this field is part of.', examples: [null] })
              .exactOptional(),
            translation: z
              .object({})
              .nullable()
              .meta({
                description:
                  'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                examples: [null],
              })
              .exactOptional(),
            note: z
              .string()
              .nullable()
              .meta({
                description:
                  'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                examples: [''],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'The meta info.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FieldsSchema.exactOptional() })),
  getFieldsCollectionId: oc
    .route({
      method: 'GET',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Retrieve a Field',
      description: 'Retrieves the details of a single field in a given collection.',
      successDescription: 'Successful request',
    })
    .input(z.object({ collection: z.string(), id: z.string() }))
    .output(z.object({ data: FieldsSchema.exactOptional() })),
  deleteFieldsCollectionId: oc
    .route({
      method: 'DELETE',
      path: '/fields/{collection}/{id}',
      tags: ['Fields'],
      summary: 'Delete a Field',
      description: 'Delete an existing field.',
      successDescription: 'Successful request',
    })
    .input(z.object({ collection: z.string(), id: z.string() })),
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
      z.object({
        collection: z.string(),
        id: z.string(),
        field: z
          .string()
          .meta({
            description: 'Unique name of the field. Field name is unique within the collection.',
            examples: ['id'],
          })
          .exactOptional(),
        type: z
          .string()
          .meta({
            description: 'Directus specific data type. Used to cast values in the API.',
            examples: ['integer'],
          })
          .exactOptional(),
        schema: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the field.', examples: ['title'] })
              .exactOptional(),
            table: z
              .string()
              .meta({ description: 'The collection of the field.', examples: ['posts'] })
              .exactOptional(),
            type: z
              .string()
              .meta({ description: 'The type of the field.', examples: ['string'] })
              .exactOptional(),
            default_value: z
              .string()
              .nullable()
              .meta({ description: 'The default value of the field.', examples: [null] })
              .exactOptional(),
            max_length: z
              .int()
              .nullable()
              .meta({ description: 'The max length of the field.', examples: [null] })
              .exactOptional(),
            is_nullable: z
              .boolean()
              .meta({ description: 'If the field is nullable.', examples: [false] })
              .exactOptional(),
            is_primary_key: z
              .boolean()
              .meta({ description: 'If the field is primary key.', examples: [false] })
              .exactOptional(),
            has_auto_increment: z
              .boolean()
              .meta({ description: 'If the field has auto increment.', examples: [false] })
              .exactOptional(),
            foreign_key_column: z
              .string()
              .nullable()
              .meta({
                description: 'Related column from the foreign key constraint.',
                examples: [null],
              })
              .exactOptional(),
            foreign_key_table: z
              .string()
              .nullable()
              .meta({
                description: 'Related table from the foreign key constraint.',
                examples: [null],
              })
              .exactOptional(),
            comment: z
              .string()
              .nullable()
              .meta({ description: 'Comment as saved in the database.', examples: [null] })
              .exactOptional(),
            schema: z
              .string()
              .meta({ description: 'Database schema (pg only).', examples: ['public'] })
              .exactOptional(),
            foreign_key_schema: z
              .string()
              .nullable()
              .meta({
                description: 'Related schema from the foreign key constraint (pg only).',
                examples: [null],
              })
              .exactOptional(),
          })
          .meta({ description: 'The schema info.' })
          .exactOptional(),
        meta: z
          .object({
            id: z
              .int()
              .meta({
                description: 'Unique identifier for the field in the `directus_fields` collection.',
                examples: [3],
              })
              .exactOptional(),
            collection: z
              .string()
              .meta({
                description: 'Unique name of the collection this field is in.',
                examples: ['posts'],
              })
              .exactOptional(),
            field: z
              .string()
              .meta({
                description:
                  'Unique name of the field. Field name is unique within the collection.',
                examples: ['title'],
              })
              .exactOptional(),
            special: z
              .array(z.string())
              .nullable()
              .meta({ description: 'Transformation flag for field', examples: [null] })
              .exactOptional(),
            'system-interface': z
              .string()
              .nullable()
              .meta({
                description:
                  'What interface is used in the admin app to edit the value for this field.',
                examples: ['primary-key'],
              })
              .exactOptional(),
            options: z
              .object({})
              .nullable()
              .meta({
                description:
                  "Options for the interface that's used. This format is based on the individual interface.",
                examples: [null],
              })
              .exactOptional(),
            display: z
              .string()
              .nullable()
              .meta({
                description:
                  'What display is used in the admin app to display the value for this field.',
                examples: [null],
              })
              .exactOptional(),
            display_options: z
              .object({})
              .nullable()
              .meta({
                description:
                  "Options for the display that's used. This format is based on the individual display.",
                examples: [null],
              })
              .exactOptional(),
            locked: z
              .boolean()
              .meta({
                description:
                  'If the field can be altered by the end user. Directus system fields have this value set to `true`.',
                examples: [true],
              })
              .exactOptional(),
            readonly: z
              .boolean()
              .meta({
                description: 'Prevents the user from editing the value in the field.',
                examples: [false],
              })
              .exactOptional(),
            hidden: z
              .boolean()
              .meta({ description: 'If this field should be hidden.', examples: [true] })
              .exactOptional(),
            sort: z
              .int()
              .nullable()
              .meta({
                description: 'Sort order of this field on the edit page of the admin app.',
                examples: [1],
              })
              .exactOptional(),
            width: z
              .enum(['half', 'half-left', 'half-right', 'full', 'fill'])
              .nullable()
              .meta({ description: 'Width of the field on the edit form.', examples: [null] })
              .exactOptional(),
            group: z
              .int()
              .nullable()
              .meta({ description: 'What field group this field is part of.', examples: [null] })
              .exactOptional(),
            translation: z
              .object({})
              .nullable()
              .meta({
                description:
                  'Key value pair of `<language>: <translation>` that allows the user to change the displayed name of the field in the admin app.',
                examples: [null],
              })
              .exactOptional(),
            note: z
              .string()
              .nullable()
              .meta({
                description:
                  'A user provided note for the field. Will be rendered alongside the interface on the edit page.',
                examples: [''],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'The meta info.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FieldsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FilesSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
  postFiles: oc
    .route({
      method: 'POST',
      path: '/files',
      tags: ['Files'],
      summary: 'Create a File',
      description: 'Create a new file',
      successDescription: 'Successful request',
    })
    .input(z.object({ data: z.string().exactOptional() }))
    .output(z.object({ data: FilesSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: z.object({ data: z.string().exactOptional() }).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(FilesSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FilesSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'Title for the file. Is extracted from the filename on upload, but can be edited by the user.',
            examples: ['User Avatar'],
          })
          .exactOptional(),
        filename_download: z
          .string()
          .meta({ description: 'Preferred filename when file is downloaded.' })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: 'Description for the file.' })
          .exactOptional(),
        folder: z
          .xor([z.string(), FoldersSchema])
          .nullable()
          .meta({ description: 'Virtual folder where this file resides in.', examples: [null] })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              'Tags for the file. Is automatically populated based on Exif data for images.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FilesSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FlowsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FlowsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: z.union([FlowsSchema]).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(FlowsSchema).exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    )
    .output(z.object({ data: FlowsSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FlowsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(FoldersSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the folder.', examples: ['Amsterdam'] }),
        parent: z
          .int()
          .meta({
            description: 'Unique identifier of the parent folder. This allows for nested folders.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FoldersSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: z
          .object({
            name: z.string().meta({ description: 'Name of the folder.', examples: ['Amsterdam'] }),
            parent: z
              .int()
              .meta({
                description:
                  'Unique identifier of the parent folder. This allows for nested folders.',
              })
              .exactOptional(),
          })
          .exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(FoldersSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FoldersSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "Name of the folder. Can't be null or empty." })
          .exactOptional(),
        parent: z
          .int()
          .meta({
            description: 'Unique identifier of the parent folder. This allows for nested folders.',
            examples: [3],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: FoldersSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(OperationsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OperationsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: z.union([OperationsSchema]).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(OperationsSchema).exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    )
    .output(z.object({ data: OperationsSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: OperationsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(PermissionsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        collection: z
          .string()
          .meta({
            description: 'What collection this permission applies to.',
            examples: ['customers'],
          })
          .exactOptional(),
        comment: z
          .enum(['none', 'create', 'update', 'full'])
          .meta({ description: 'If the user can post comments.' })
          .exactOptional(),
        create: z
          .enum(['none', 'full'])
          .meta({ description: 'If the user can create items.' })
          .exactOptional(),
        delete: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        explain: z
          .enum(['none', 'create', 'update', 'always'])
          .meta({
            description: 'If the user is required to leave a comment explaining what was changed.',
          })
          .exactOptional(),
        read: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can read items.' })
          .exactOptional(),
        role: z
          .int()
          .meta({
            description: 'Unique identifier of the role this permission applies to.',
            examples: [3],
          })
          .exactOptional(),
        read_field_blacklist: z
          .array(z.string())
          .meta({
            description: 'Explicitly denies read access for specific fields.',
            examples: [['featured_image']],
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ description: 'What status this permission applies to.' })
          .exactOptional(),
        status_blacklist: z
          .array(z.string())
          .meta({ description: 'Explicitly denies specific statuses to be used.' })
          .exactOptional(),
        update: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        write_field_blacklist: z
          .array(z.string())
          .meta({ description: 'Explicitly denies write access for specific fields.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PermissionsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            collection: z
              .string()
              .meta({
                description: 'What collection this permission applies to.',
                examples: ['customers'],
              })
              .exactOptional(),
            comment: z
              .enum(['none', 'create', 'update', 'full'])
              .meta({ description: 'If the user can post comments.' })
              .exactOptional(),
            create: z
              .enum(['none', 'full'])
              .meta({ description: 'If the user can create items.' })
              .exactOptional(),
            delete: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can update items.' })
              .exactOptional(),
            explain: z
              .enum(['none', 'create', 'update', 'always'])
              .meta({
                description:
                  'If the user is required to leave a comment explaining what was changed.',
              })
              .exactOptional(),
            read: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can read items.' })
              .exactOptional(),
            role: z
              .int()
              .meta({
                description: 'Unique identifier of the role this permission applies to.',
                examples: [3],
              })
              .exactOptional(),
            read_field_blacklist: z
              .array(z.string())
              .meta({
                description: 'Explicitly denies read access for specific fields.',
                examples: [['featured_image']],
              })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: 'What status this permission applies to.' })
              .exactOptional(),
            status_blacklist: z
              .array(z.string())
              .meta({ description: 'Explicitly denies specific statuses to be used.' })
              .exactOptional(),
            update: z
              .enum(['none', 'mine', 'role', 'full'])
              .meta({ description: 'If the user can update items.' })
              .exactOptional(),
            write_field_blacklist: z
              .array(z.string())
              .meta({ description: 'Explicitly denies write access for specific fields.' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PermissionsSchema).exactOptional() })),
  getPermissionsMe: oc
    .route({
      method: 'GET',
      path: '/permissions/me',
      tags: ['Permissions'],
      summary: 'List My Permissions',
      description: 'List the permissions that apply to the current user.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.array(PermissionsSchema).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PermissionsSchema.exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        collection: z
          .object({})
          .meta({ description: 'What collection this permission applies to.' })
          .exactOptional(),
        comment: z
          .enum(['none', 'create', 'update'])
          .meta({ description: 'If the user can post comments. `full`.' })
          .exactOptional(),
        create: z
          .enum(['none', 'full'])
          .meta({ description: 'If the user can create items.' })
          .exactOptional(),
        delete: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        explain: z
          .enum(['none', 'create', 'update', 'always'])
          .meta({
            description: 'If the user is required to leave a comment explaining what was changed.',
          })
          .exactOptional(),
        read: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can read items.' })
          .exactOptional(),
        read_field_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies read access for specific fields.' })
          .exactOptional(),
        role: z
          .object({})
          .meta({ description: 'Unique identifier of the role this permission applies to.' })
          .exactOptional(),
        status: z
          .object({})
          .meta({ description: 'What status this permission applies to.' })
          .exactOptional(),
        status_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies specific statuses to be used.' })
          .exactOptional(),
        update: z
          .enum(['none', 'mine', 'role', 'full'])
          .meta({ description: 'If the user can update items.' })
          .exactOptional(),
        write_field_blacklist: z
          .object({})
          .meta({ description: 'Explicitly denies write access for specific fields.' })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: PermissionsSchema.exactOptional() })),
  getRelations: oc
    .route({
      method: 'GET',
      path: '/relations',
      tags: ['Relations'],
      summary: 'List Relations',
      description: 'List the relations.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.array(RelationsSchema).exactOptional() })),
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
      z.object({
        collection_many: z
          .string()
          .meta({
            description: 'Collection that has the field that holds the foreign key.',
            examples: ['articles'],
          })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({
            description: 'Collection on the _one_ side of the relationship.',
            examples: ['authors'],
          })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
            examples: ['author'],
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RelationsSchema.exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.object({ data: RelationsSchema.exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        collection_many: z
          .string()
          .meta({ description: 'Collection that has the field that holds the foreign key.' })
          .exactOptional(),
        collection_one: z
          .string()
          .meta({ description: 'Collection on the _one_ side of the relationship.' })
          .exactOptional(),
        field_many: z
          .string()
          .meta({
            description: 'Foreign key. Field that holds the primary key of the related collection.',
          })
          .exactOptional(),
        field_one: z
          .string()
          .meta({
            description: 'Alias column that serves as the _one_ side of the relationship.',
            examples: ['books'],
          })
          .exactOptional(),
        junction_field: z
          .string()
          .meta({
            description:
              'Field on the junction table that holds the primary key of the related collection.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RelationsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RevisionsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RevisionsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(RolesSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the role.', examples: ['Interns'] })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RolesSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        keys: z.array(z.string()).exactOptional(),
        data: z
          .object({
            description: z
              .string()
              .meta({ description: 'Description of the role.' })
              .exactOptional(),
            enforce_tfa: z
              .boolean()
              .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
              .exactOptional(),
            external_id: z
              .string()
              .meta({ description: 'ID used with external services in SCIM.' })
              .exactOptional(),
            ip_access: z
              .array(z.string())
              .meta({
                description:
                  'Array of IP addresses that are allowed to connect to the API as a user of this role.',
              })
              .exactOptional(),
            module_listing: z
              .string()
              .meta({ description: 'Custom override for the admin app module bar navigation.' })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'Name of the role.', examples: ['Interns'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(RolesSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: RolesSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        description: z.string().meta({ description: 'Description of the role.' }).exactOptional(),
        enforce_tfa: z
          .boolean()
          .meta({ description: 'Whether or not this role enforces the use of 2FA.' })
          .exactOptional(),
        external_id: z
          .string()
          .meta({ description: 'ID used with external services in SCIM.' })
          .exactOptional(),
        ip_access: z
          .array(z.string())
          .meta({
            description:
              'Array of IP addresses that are allowed to connect to the API as a user of this role.',
          })
          .exactOptional(),
        module_listing: z
          .string()
          .meta({ description: 'Custom override for the admin app module bar navigation.' })
          .exactOptional(),
        name: z.string().meta({ description: 'Name of the role.' }).exactOptional(),
      }),
    )
    .output(z.object({ data: RolesSchema.exactOptional() })),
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
      z.object({
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        includeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        excludeCollections: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SchemaSchema.exactOptional() })),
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
    .input(z.object({ data: DiffSchema.exactOptional() })),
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
      z.object({
        force: z.stringbool().exactOptional(),
        mode: z.enum(['merge', 'mirror']).default('mirror').exactOptional(),
        data: SchemaSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: DiffSchema.exactOptional() })),
  getServerInfo: oc
    .route({
      method: 'GET',
      path: '/server/info',
      tags: ['Server'],
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: z.object({}).exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: SettingsSchema.exactOptional() })),
  patchSettings: oc
    .route({
      method: 'PATCH',
      path: '/settings',
      tags: ['Settings'],
      summary: 'Update Settings',
      description: 'Update the settings',
      successDescription: 'Successful request',
    })
    .input(z.object({}))
    .output(z.object({ data: SettingsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(UsersSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
    .output(z.object({ data: UsersSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: UsersSchema.exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(UsersSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UsersSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'First name of the user.', examples: ['Admin'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name of the user.', examples: ['User'] })
          .exactOptional(),
        email: z
          .email()
          .meta({
            description: 'Unique email address for the user.',
            examples: ['admin@example.com'],
          })
          .exactOptional(),
        password: z.string().meta({ description: 'Password of the user.' }).exactOptional(),
        location: z
          .string()
          .nullable()
          .meta({ description: "The user's location.", examples: [null] })
          .exactOptional(),
        title: z
          .string()
          .nullable()
          .meta({ description: "The user's title.", examples: [null] })
          .exactOptional(),
        description: z
          .string()
          .nullable()
          .meta({ description: "The user's description.", examples: [null] })
          .exactOptional(),
        tags: z
          .array(z.string())
          .nullable()
          .meta({ description: "The user's tags.", examples: [null] })
          .exactOptional(),
        avatar: z
          .xor([z.string(), FilesSchema])
          .nullable()
          .meta({ description: "The user's avatar.", examples: [null] })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: "The user's language used in Directus.", examples: ['en-US'] })
          .exactOptional(),
        theme: z
          .enum(['light', 'dark', 'auto'])
          .meta({ description: 'What theme the user is using.', examples: ['auto'] })
          .exactOptional(),
        tfa_secret: z
          .string()
          .nullable()
          .meta({
            description: "The 2FA secret string that's used to generate one time passwords.",
            examples: [null],
          })
          .exactOptional(),
        status: z
          .enum(['active', 'invited', 'draft', 'suspended', 'deleted'])
          .meta({ description: 'Status of the user.', examples: ['active'] })
          .exactOptional(),
        role: z
          .xor([z.string(), RolesSchema])
          .meta({
            description: 'Unique identifier of the role of this user.',
            examples: ['2f24211d-d928-469a-aea3-3c8f53d4e426'],
          })
          .exactOptional(),
        token: z
          .string()
          .nullable()
          .meta({ description: 'Static token for the user.' })
          .exactOptional(),
        last_access: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'When this user used the API last.',
            examples: ['2020-05-31T14:32:37Z'],
          })
          .exactOptional(),
        last_page: z
          .string()
          .nullable()
          .meta({
            description: 'Last page that the user was on.',
            examples: ['/my-project/settings/collections/a'],
          })
          .exactOptional(),
      }),
    )
    .output(z.object({ data: z.object({}).exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        email: z
          .string()
          .meta({
            description: 'Email address or array of email addresses of the to-be-invited user(s).',
          })
          .exactOptional(),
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
      z.object({
        token: z
          .string()
          .meta({ description: 'Accept invite token.', examples: ['eyJh...KmUk'] })
          .exactOptional(),
        password: z
          .string()
          .meta({ description: 'Password of the user.', examples: ['d1r3ctu5'] })
          .exactOptional(),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: UsersSchema.exactOptional() })),
  patchUsersMe: oc
    .route({
      method: 'PATCH',
      path: '/users/me',
      tags: ['Users'],
      summary: 'Update Current User',
      description: 'Update the currently authenticated user.',
      successDescription: 'Successful request',
    })
    .output(z.object({ data: UsersSchema.exactOptional() })),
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
      z.object({
        secret: z
          .string()
          .meta({
            description: 'The secret from the tfa/generate endpoint.',
            examples: ['JBSWY3DPEHPK3PXP'],
          }),
        otp: z
          .string()
          .meta({
            description: "One-time-password from the user's authenticator app.",
            examples: ['123456'],
          }),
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
      z.object({
        password: z
          .string()
          .meta({
            description:
              "The user's current password. Required when using the default authentication provider.",
            examples: ['password'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            secret: z
              .string()
              .meta({
                description: 'Base32-encoded TOTP secret to store in the authenticator app.',
                examples: ['JBSWY3DPEHPK3PXP'],
              })
              .exactOptional(),
            otpauth_url: z
              .string()
              .meta({
                description: 'OTPauth URI for QR code generation.',
                examples: [
                  'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(
      z.object({
        last_page: z
          .string()
          .meta({ description: 'Path of the page you used last.' })
          .exactOptional(),
      }),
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
      z.object({
        email: z
          .email()
          .meta({ description: 'Email address of the new user.', examples: ['user@example.com'] }),
        password: z
          .string()
          .meta({ description: 'Password for the new user.', examples: ['password'] }),
        first_name: z
          .string()
          .meta({ description: 'First name of the new user.', examples: ['Jane'] })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'Last name of the new user.', examples: ['Doe'] })
          .exactOptional(),
        verification_url: z
          .url()
          .meta({
            description: 'Custom URL for the email verification link.',
            examples: ['https://example.com/verify'],
          })
          .exactOptional(),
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
    .input(z.object({ token: z.string() })),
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
      z.object({
        collection: z.string(),
        item: z.number().meta({ description: 'Primary key of item to move' }).exactOptional(),
        to: z
          .number()
          .meta({ description: 'Primary key of item where to move the current item to' })
          .exactOptional(),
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
      z.object({
        mode: z.enum(['add', 'merge']).default('add').exactOptional(),
        dryRun: z.stringbool().exactOptional(),
        dangerouslyAllowDelete: z.stringbool().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            applied: z
              .boolean()
              .meta({ description: 'Whether the changes were committed. `false` for a dry run.' })
              .exactOptional(),
            mode: z.enum(['add', 'merge']).exactOptional(),
            collections: z
              .record(
                z.string(),
                z.object({
                  existing: z
                    .array(z.string())
                    .meta({
                      description:
                        'Primary keys of pre-existing records that were matched and updated.',
                    })
                    .exactOptional(),
                  new: z
                    .array(z.string())
                    .meta({ description: 'Primary keys of newly created records.' })
                    .exactOptional(),
                  deleted: z
                    .array(z.string())
                    .meta({
                      description:
                        'Primary keys of records that were deleted (only when `dangerouslyAllowDelete` is set).',
                    })
                    .exactOptional(),
                  mapped: z
                    .object({})
                    .meta({
                      description:
                        'Provided primary key -> new primary key, for records whose key was remapped.',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'Per-collection summary of the changes made.' })
              .exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ collection: z.string(), background: z.stringbool().exactOptional() })),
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
      z.object({
        collection: z.string(),
        format: z
          .enum(['csv', 'csv_utf8', 'xml', 'json', 'yaml'])
          .meta({ description: 'What file format to save the export to.' }),
        query: QuerySchema,
        file: FilesSchema.meta({
          description: 'Optional file metadata to apply to the created file.',
        }).exactOptional(),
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
      z.object({
        length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .string()
          .meta({ examples: ['1>M3+4oh.S'] })
          .exactOptional(),
      }),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        aggregate: z
          .object({
            count: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            countDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sum: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            sumDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avg: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            avgDistinct: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            min: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
            max: z
              .union([
                z.string(),
                z.preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string()),
                ),
              ])
              .exactOptional(),
          })
          .exactOptional(),
        groupBy: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        deep: z.object({}).exactOptional(),
        alias: z.object({}).exactOptional(),
        export: z.enum(['csv', 'csv_utf8', 'json', 'xml', 'yaml']).exactOptional(),
        backlink: z.stringbool().default(true).exactOptional(),
        meta: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.enum(['total_count', 'filter_count'])),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z.array(VersionsSchema).exactOptional(),
        meta: MetadataSchema.exactOptional(),
      }),
    ),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: VersionsSchema.exactOptional() })),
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
      z.object({
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        filter: z.object({}).exactOptional(),
        search: z.string().exactOptional(),
        sort: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(-1),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
        data: z.union([VersionsSchema]).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(VersionsSchema).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: VersionsSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        fields: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          )
          .exactOptional(),
      }),
    )
    .output(z.object({ data: VersionsSchema.exactOptional() })),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    )
    .output(z.object({})),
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
      z.object({ id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }) }),
    )
    .output(z.object({ data: z.object({}).exactOptional() })),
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
      z.object({
        id: z.string().meta({ examples: ['8cbb43fe-4cdf-4991-8352-c461779cec02'] }),
        mainHash: z
          .string()
          .meta({ description: 'Hash of the main version of the item to be promoted.' })
          .exactOptional(),
        fields: z
          .string()
          .meta({
            description: 'Optional array of field names of which the values are to be promoted.',
          })
          .exactOptional(),
      }),
    )
    .output(z.object({})),
}
