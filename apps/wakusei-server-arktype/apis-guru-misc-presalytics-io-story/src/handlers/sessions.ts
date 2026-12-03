import { os } from '@orpc/server'
import { type } from 'arktype'
import { SessionSchema, ViewSchema } from '../components'

export const getSessionsSessionId = os
  .route({
    method: 'GET',
    path: '/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Sessions: Get',
    description: 'Get session metadata',
    successDescription: 'A session object',
  })
  .input(
    type({
      session_id: type('string.uuid'),
      'include_relationships?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    }),
  )
  .output(SessionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSessionsSessionId = os
  .route({
    method: 'DELETE',
    path: '/sessions/{session_id}',
    tags: ['Sessions'],
    summary: 'Sessions: Delete by Id',
    description: 'Remove a session and dependant data.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ session_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSessionsSessionIdViews = os
  .route({
    method: 'GET',
    path: '/sessions/{session_id}/views',
    tags: ['Views'],
    summary: 'Views: List Session Views',
    description: 'Get data for all views in a session',
    successDescription: 'A List of session views',
  })
  .input(type({ session_id: type('string.uuid') }))
  .output(type(ViewSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSessionsSessionIdViews = os
  .route({
    method: 'POST',
    path: '/sessions/{session_id}/views',
    tags: ['Views'],
    summary: 'Views: Create A Session View',
    description: 'Create a page view object for a viewing session',
    successDescription: 'A new view object',
  })
  .input(
    type({
      session_id: type('string.uuid'),
      'activeMSecs?': type('number.integer'),
      'additional?': type('string'),
      endTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      pageNumber: type('number.integer'),
      startTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
