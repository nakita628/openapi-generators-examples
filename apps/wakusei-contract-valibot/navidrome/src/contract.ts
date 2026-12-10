import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  CapabilitiesSchema,
  CredentialsRequestSchema,
  GrantCreatedSchema,
  GrantListSchema,
  LogoutResponseSchema,
  PasswordChangeRequestSchema,
  ServerInfoSchema,
  TrackListSchema,
  TrackResponseSchema,
} from './components'

export const contract = {
  getServer: oc
    .route({
      method: 'GET',
      path: '/server',
      tags: ['server'],
      summary: 'Describe the server',
      description:
        'Returns the public server description. No authentication required.\nCapability modules are listed by `GET /capabilities`.\n',
      successDescription: 'Server description.',
    })
    .output(ServerInfoSchema),
  getCapabilities: oc
    .route({
      method: 'GET',
      path: '/capabilities',
      tags: ['server'],
      summary: 'List implemented capability modules',
      description:
        'The capability modules this server implements. Any valid grant may read it, whatever its scopes.',
      successDescription: 'Implemented modules.',
    })
    .output(CapabilitiesSchema),
  getOpenapiJson: oc
    .route({
      method: 'GET',
      path: '/openapi.json',
      tags: ['server'],
      summary: 'Get the OpenAPI document (JSON)',
      description:
        'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
      successDescription: 'The OpenAPI document.',
    })
    .output(v.pipe(v.object({}), v.description('OpenAPI 3.0 document.'))),
  getAuthGrants: oc
    .route({
      method: 'GET',
      path: '/auth/grants',
      tags: ['auth'],
      summary: 'List my grants',
      description:
        "The caller's grants, most recently used first. Grants idle long enough to have expired are not listed.",
      successDescription: 'A page of grants.',
    })
    .input(
      v.object({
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
                v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(2000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
      }),
    )
    .output(GrantListSchema),
  getTracks: oc
    .route({
      method: 'GET',
      path: '/tracks',
      tags: ['tracks'],
      summary: 'List tracks',
      description:
        'Tracks in the libraries the caller can access, with the extras named in `include`. Tracks whose file is missing are not listed.',
      successDescription: 'A page of tracks.',
    })
    .input(
      v.object({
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
                v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(2000),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        sort: v.optional(v.pipe(v.string(), v.maxCodePoints(512))),
        seed: v.optional(v.pipe(v.string(), v.regex(/^[A-Za-z0-9_-]{1,64}$/))),
        ids: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 200, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(200),
          ),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(32),
          ),
        ),
      }),
    )
    .output(TrackListSchema),
  getOpenapiYaml: oc.route({
    method: 'GET',
    path: '/openapi.yaml',
    tags: ['server'],
    summary: 'Get the OpenAPI document (YAML)',
    description:
      'The bundled OpenAPI document of the running server version. Supports ETag revalidation.',
    successDescription: 'The OpenAPI document.',
  }),
  deleteAuthGrantsId: oc
    .route({
      method: 'DELETE',
      path: '/auth/grants/{id}',
      tags: ['auth'],
      summary: 'Revoke one of my grants',
      description:
        "Revokes the grant; requests with its secret fail from then on. Another user's grant id answers 404.",
      successStatus: 204,
      successDescription: 'Revoked.',
    })
    .input(v.object({ id: v.pipe(v.string(), v.maxCodePoints(64)) })),
  getTracksId: oc
    .route({
      method: 'GET',
      path: '/tracks/{id}',
      tags: ['tracks'],
      summary: 'Get a track',
      description:
        'One track, with the extras named in `include`. A track in a library the caller cannot access, or whose file is missing, answers 404.',
      successDescription: 'The track.',
    })
    .input(
      v.object({
        id: v.pipe(v.string(), v.maxCodePoints(64)),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', maxItems: 32, items: { type: 'string', maxLength: 64 } }),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.maxCodePoints(64))),
            v.maxLength(32),
          ),
        ),
      }),
    )
    .output(TrackResponseSchema),
  postAuthLogout: oc
    .route({
      method: 'POST',
      path: '/auth/logout',
      tags: ['auth'],
      summary: 'Log out',
      description:
        'Revokes the grant that made this request. Needs no scope, so any grant can end itself.',
      successDescription: 'Logged out.',
    })
    .output(LogoutResponseSchema),
  postAuthLogin: oc
    .route({
      method: 'POST',
      path: '/auth/login',
      tags: ['auth'],
      summary: 'Log in with a password',
      description:
        'Checks the username and password and returns a new grant. Unknown user and wrong password fail the same way.',
      successDescription: 'The new grant.',
    })
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema),
  postAuthSetup: oc
    .route({
      method: 'POST',
      path: '/auth/setup',
      tags: ['auth'],
      summary: 'Create the first admin',
      description:
        'Creates the first administrator while `setupRequired` is true and returns a grant for it. Answers 409 `setup_complete` once any user exists. A server with no setup step always answers 409.',
      successStatus: 201,
      successDescription: 'The admin was created.',
    })
    .input(CredentialsRequestSchema)
    .output(GrantCreatedSchema),
  postAuthPassword: oc
    .route({
      method: 'POST',
      path: '/auth/password',
      tags: ['auth'],
      summary: 'Change my password',
      description:
        "Changes the caller's password. By default every other grant of the user is revoked; the calling grant survives. On Navidrome the change also ends the user's sessions on its other APIs, regardless of `revokeOtherGrants`, which only covers API v1 grants. Answers 409 `password_managed_externally` when the password is not stored by this server.",
      successStatus: 204,
      successDescription: 'Password changed.',
    })
    .input(PasswordChangeRequestSchema),
}
