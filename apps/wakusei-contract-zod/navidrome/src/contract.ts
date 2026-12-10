import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .output(z.object({}).meta({ description: 'OpenAPI 3.0 document.' })),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(100)
          .exactOptional(),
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
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(2000),
          )
          .default(100)
          .exactOptional(),
        sort: z.string().max(512).exactOptional(),
        seed: z
          .string()
          .regex(/^[A-Za-z0-9_-]{1,64}$/)
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(64)).max(200),
            ),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(64)).max(32),
            ),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string().max(64) })),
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
      z.object({
        id: z.string().max(64),
        include: z
          .preprocess(
            (val) => {
              if (typeof val !== 'string') return val
              const text = val
              return text === '' ? [] : text.split(',')
            },
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().max(64)).max(32),
            ),
          )
          .exactOptional(),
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
