import { os } from '@orpc/server'
import * as v from 'valibot'
import { PortalSessionSchema } from '../components'

export const postPortalSessions = os
  .route({
    method: 'POST',
    path: '/portal_sessions',
    tags: ['portal_sessions'],
    summary: 'Create a portal session',
    description:
      'Creates a portal session for a customer. The session resource in the response contains the access URL. Forward the customer to that access URL. If you would like to logout the customer later via API call, you need to store the id of the portal session resource returned by this API. While creating a session, you also need to pass the redirect URL to which your customers will be sent to upon logout from the portal UI.\n',
  })
  .output(
    v.pipe(
      v.object({
        portal_session: v.pipe(
          PortalSessionSchema,
          v.description('Resource object representing portal_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortalSessionsPortalSessionIdActivate = os
  .route({
    method: 'POST',
    path: '/portal_sessions/{portal-session-id}/activate',
    tags: ['portal_sessions'],
    summary: 'Activate a portal session',
    description:
      'When an user is sent back to your return URL with session details, you should validate that information by calling this API. The details passed to the **return_url** should be sent as below:\n\n* **auth_session_id** - this should be sent as part of the endpoint.\n* **auth_session_token** - this should be sent as value for the input parameter **token**.\n\n**Note:** This API is not applicable for [in-app](https://www.chargebee.com/docs/v3-self-serve-portal.html) portal.\n',
  })
  .input(v.object({ 'portal-session-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        portal_session: v.pipe(
          PortalSessionSchema,
          v.description('Resource object representing portal_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPortalSessionsPortalSessionIdLogout = os
  .route({
    method: 'POST',
    path: '/portal_sessions/{portal-session-id}/logout',
    tags: ['portal_sessions'],
    summary: 'Logout a portal session',
    description:
      'Logs out the portal session. Typically this should be called when customers logout of your application.\n\nIf this API is called for a Portal Session that currently is in :\n\n* "created" status, the session status will be marked as "logged_out" and the access URL will become invalid.\n* "logged_in" status, the session status will be marked as "logged_out" and customer will not be able to use that session.\n* "logged_out" status, this will return normally without changing any attribute of this resource.\n',
  })
  .input(v.object({ 'portal-session-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        portal_session: v.pipe(
          PortalSessionSchema,
          v.description('Resource object representing portal_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPortalSessionsPortalSessionId = os
  .route({
    method: 'GET',
    path: '/portal_sessions/{portal-session-id}',
    tags: ['portal_sessions'],
    summary: 'Retrieve a portal session',
    description:
      'This API retrieves a portal session using `portal_session_id`\nas a path parameter.\n',
  })
  .input(v.object({ 'portal-session-id': v.string() }))
  .output(
    v.pipe(
      v.object({
        portal_session: v.pipe(
          PortalSessionSchema,
          v.description('Resource object representing portal_session\n'),
        ),
      }),
      v.metadata({ examples: [null] }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
