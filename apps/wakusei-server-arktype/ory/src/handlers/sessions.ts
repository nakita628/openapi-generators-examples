import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeleteMySessionsCountSchema,
  SessionSchema,
  SuccessfulNativeLoginSchema,
} from '../components'

export const getSessions = os
  .route({
    method: 'GET',
    path: '/sessions',
    tags: ['frontend'],
    summary: 'Get My Active Sessions',
    description:
      'This endpoints returns all other active sessions that belong to the logged-in user.\nThe current session can be retrieved by calling the `/sessions/whoami` endpoint.',
    successDescription: 'List My Session Response',
  })
  .input(
    type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': type('string'),
    }),
  )
  .output(type(SessionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessions = os
  .route({
    method: 'DELETE',
    path: '/sessions',
    tags: ['frontend'],
    summary: 'Disable my other sessions',
    description:
      'Calling this endpoint invalidates all except the current session that belong to the logged-in user.\nSession data are not deleted.',
    successDescription: 'deleteMySessionsCount',
  })
  .output(DeleteMySessionsCountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsTokenExchange = os
  .route({
    method: 'GET',
    path: '/sessions/token-exchange',
    tags: ['frontend'],
    summary: 'Exchange Session Token',
    successDescription: 'successfulNativeLogin',
  })
  .input(type({ init_code: type('string'), return_to_code: type('string') }))
  .output(SuccessfulNativeLoginSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsWhoami = os
  .route({
    method: 'GET',
    path: '/sessions/whoami',
    tags: ['frontend'],
    summary: 'Check Who the Current HTTP Session Belongs To',
    description:
      'Uses the HTTP Headers in the GET request to determine (e.g. by using checking the cookies) who is authenticated.\nReturns a session object in the body or 401 if the credentials are invalid or no credentials were sent.\nWhen the request it successful it adds the user ID to the \'X-Kratos-Authenticated-Identity-Id\' header\nin the response.\n\nIf you call this endpoint from a server-side application, you must forward the HTTP Cookie Header to this endpoint:\n\n```js\npseudo-code example\nrouter.get(\'/protected-endpoint\', async function (req, res) {\nconst session = await client.toSession(undefined, req.header(\'cookie\'))\n\nconsole.log(session)\n})\n```\n\nWhen calling this endpoint from a non-browser application (e.g. mobile app) you must include the session token:\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token")\n\nconsole.log(session)\n```\n\nWhen using a token template, the token is included in the `tokenized` field of the session.\n\n```js\npseudo-code example\n...\nconst session = await client.toSession("the-session-token", { tokenize_as: "example-jwt-template" })\n\nconsole.log(session.tokenized) // The JWT\n```\n\nDepending on your configuration this endpoint might return a 403 status code if the session has a lower Authenticator\nAssurance Level (AAL) than is possible for the identity. This can happen if the identity has password + webauthn\ncredentials (which would result in AAL2) but the session has only AAL1. If this error occurs, ask the user\nto sign in with the second factor or change the configuration.\n\nThis endpoint is useful for:\n\nAJAX calls. Remember to send credentials and set up CORS correctly!\nReverse proxies and API Gateways\nServer-side calls - use the `X-Session-Token` header!\n\nThis endpoint authenticates users by checking:\n\nif the `Cookie` HTTP header was set containing an Ory Kratos Session Cookie;\nif the `Authorization: bearer <ory-session-token>` HTTP header was set with a valid Ory Kratos Session Token;\nif the `X-Session-Token` HTTP header was set with a valid Ory Kratos Session Token.\n\nIf none of these headers are set or the cookie or token are invalid, the endpoint returns a HTTP 401 status code.\n\nAs explained above, this request may fail due to several reasons. The `error.id` can be one of:\n\n`session_inactive`: No active session was found in the request (e.g. no Ory Session Cookie / Ory Session Token).\n`session_aal2_required`: An active session was found but it does not fulfil the Authenticator Assurance Level, implying that the session must (e.g.) authenticate the second factor.',
    successDescription: 'session',
  })
  .input(type({ 'tokenize_as?': type('string') }))
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionsId = os
  .route({
    method: 'DELETE',
    path: '/sessions/{id}',
    tags: ['frontend'],
    summary: 'Disable one of my sessions',
    description:
      'Calling this endpoint invalidates the specified session. The current session cannot be revoked.\nSession data are not deleted.',
    successStatus: 204,
    successDescription:
      'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
