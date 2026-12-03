import { os } from '@orpc/server'
import * as v from 'valibot'
import { ReverificationSchema, SessionRefreshSchema, SessionSchema } from '../components'

export const getSessions = os
  .route({
    method: 'GET',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'List all sessions',
    description:
      'Returns a list of sessions matching the provided criteria.\nThe sessions are returned sorted by creation date, with the newest sessions appearing first.\n\nNote: This endpoint does not return all sessions that have ever existed. Old and inactive sessions are periodically cleaned up and will not be included in the results.\n\n**Deprecation Notice (2024-01-01):** All parameters were initially considered optional, however\nmoving forward at least one of `client_id` or `user_id` parameters should be provided.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      client_id: v.optional(v.string()),
      user_id: v.optional(v.string()),
      status: v.optional(
        v.picklist(['abandoned', 'active', 'ended', 'expired', 'removed', 'replaced', 'revoked']),
      ),
      paginated: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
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
    }),
  )
  .output(v.array(SessionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessions = os
  .route({
    method: 'POST',
    path: '/sessions',
    tags: ['Sessions'],
    summary: 'Create a new active session',
    description:
      'Create a new active session for the provided user ID.\n\n**This operation is intended only for use in testing, and is not available for production instances.** If you are looking to generate a user session from the backend,\nwe recommend using the [Sign-in Tokens](https://clerk.com/docs/reference/backend-api/tag/Sign-in-Tokens#operation/CreateSignInToken) resource instead.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      user_id: v.pipe(v.string(), v.description('The ID representing the user')),
      active_organization_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the organization to set as active for this session'),
        ),
      ),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Retrieve a session',
    description: 'Retrieve the details of a session',
    successDescription: 'Success',
  })
  .input(v.object({ session_id: v.string() }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSessionsSessionId = os
  .route({
    method: 'PATCH',
    path: '/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Update a session',
    description:
      "Changes when a session expires. Use this to give one session a longer or shorter lifetime than the one configured for your instance, for example to keep a user signed in on a device they chose to remember.\n\n`expire_at` can exceed the instance's session lifetime. The change applies only to this session, so new sign-ins still start from the instance's session lifetime. If `expire_at` is later than the session's `abandon_at`, `abandon_at` moves to the same time. The inactivity timeout, if your instance has one, still applies.\n\nOnly active and pending sessions can be updated. Expired, revoked, and other ended sessions can't be revived, and sessions with an actor, such as impersonation and agent sessions, can't be updated. To end a session immediately, revoke it instead.\n\nTake the session ID from the `sid` claim of a verified session token. Never take it from an unverified client request, or a user could change another user's session.\n\nRequires a plan that includes custom session duration.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      session_id: v.string(),
      expire_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
        ),
      ),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdRefresh = os
  .route({
    method: 'POST',
    path: '/sessions/{session_id}/refresh',
    tags: ['Sessions'],
    summary: 'Refresh a session',
    description:
      'Refreshes a session by creating a new session token. A 401 is returned when there\nare validation errors, which signals the SDKs to fall back to the handshake flow.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      session_id: v.string(),
      expired_token: v.pipe(
        v.string(),
        v.description(
          'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
        ),
      ),
      refresh_token: v.pipe(
        v.string(),
        v.description(
          "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
        ),
      ),
      request_origin: v.pipe(v.string(), v.description('The origin of the request.')),
      request_headers: v.optional(
        v.pipe(v.nullable(v.any()), v.description('The headers of the request.')),
      ),
      format: v.optional(
        v.pipe(
          v.optional(v.nullable(v.picklist(['token', 'cookie'])), 'token'),
          v.description('The format of the response.'),
        ),
      ),
      request_originating_ip: v.optional(
        v.pipe(v.nullable(v.string()), v.description('The IP address of the request.')),
      ),
    }),
  )
  .output(SessionRefreshSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsSessionIdReverificationsReverificationId = os
  .route({
    method: 'GET',
    path: '/sessions/{session_id}/reverifications/{reverification_id}',
    tags: ['Sessions'],
    summary: 'Retrieve a reverification',
    description:
      "Retrieve a reverification scoped to a session. A resource server can use this to validate a reverification id it received from its client: confirm it is real, scoped to the expected session, completed, and how fresh each factor is. Single-use / replay detection is the caller's responsibility (the id is stable, so the caller dedups consumed ids).\n",
    successDescription: 'Success',
  })
  .input(v.object({ session_id: v.string(), reverification_id: v.string() }))
  .output(ReverificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdRevoke = os
  .route({
    method: 'POST',
    path: '/sessions/{session_id}/revoke',
    tags: ['Sessions'],
    summary: 'Revoke a session',
    description:
      'Sets the status of a session as "revoked", which is an unauthenticated state.\nIn multi-session mode, a revoked session will still be returned along with its client object, however the user will need to sign in again.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      session_id: v.string(),
      reset_device_trust: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
          ),
        ),
      ),
      reset_client_trust: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
          ),
          v.metadata({ deprecated: true }),
        ),
      ),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdTokens = os
  .route({
    method: 'POST',
    path: '/sessions/{session_id}/tokens',
    tags: ['Sessions'],
    summary: 'Create a session token',
    description: 'Creates a session JSON Web Token (JWT) based on a session.',
  })
  .input(
    v.object({
      session_id: v.string(),
      expires_in_seconds: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
          v.description('Use this parameter to override the default session token lifetime.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ object: v.literal('token'), jwt: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdTokensTemplateName = os
  .route({
    method: 'POST',
    path: '/sessions/{session_id}/tokens/{template_name}',
    tags: ['Sessions'],
    summary: 'Create a session token from a JWT template',
    description:
      'Creates a JSON Web Token (JWT) based on a session and a JWT Template name defined for your instance',
  })
  .input(
    v.object({
      session_id: v.string(),
      template_name: v.string(),
      expires_in_seconds: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(315360000))),
          v.description('Use this parameter to override the JWT lifetime.'),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ object: v.literal('token'), jwt: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
