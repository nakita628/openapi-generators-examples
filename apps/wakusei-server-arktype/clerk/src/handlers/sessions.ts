import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'client_id?': type('string'),
      'user_id?': type('string'),
      'status?': type(
        "'abandoned' | 'active' | 'ended' | 'expired' | 'removed' | 'replaced' | 'revoked'",
      ),
      'paginated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  .output(type(SessionSchema).array())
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
    type({
      user_id: type('string').describe('The ID representing the user'),
      'active_organization_id?': type('string').describe(
        'The ID of the organization to set as active for this session',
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
  .input(type({ session_id: type('string') }))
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
    type({
      session_id: type('string'),
      expire_at: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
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
    type({
      session_id: type('string'),
      expired_token: type('string').describe(
        'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
      ),
      refresh_token: type('string').describe(
        "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
      ),
      request_origin: type('string').describe('The origin of the request.'),
      'request_headers?': type('unknown | null').describe('The headers of the request.'),
      'format?': type("'token' | 'cookie' | null").describe('The format of the response.'),
      'request_originating_ip?': type('string | null').describe('The IP address of the request.'),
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
  .input(type({ session_id: type('string'), reverification_id: type('string') }))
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
    type({
      session_id: type('string'),
      'reset_device_trust?': type('boolean').describe(
        "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
      ),
      'reset_client_trust?': type('boolean').describe(
        'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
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
    type({
      session_id: type('string'),
      'expires_in_seconds?': type(
        'number.integer >= 30 & number.integer <= 315360000 | null',
      ).describe('Use this parameter to override the default session token lifetime.'),
    }),
  )
  .output(type({ 'object?': "'token'", 'jwt?': 'string' }))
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
    type({
      session_id: type('string'),
      template_name: type('string'),
      'expires_in_seconds?': type(
        'number.integer >= 30 & number.integer <= 315360000 | null',
      ).describe('Use this parameter to override the JWT lifetime.'),
    }),
  )
  .output(type({ 'object?': "'token'", 'jwt?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
