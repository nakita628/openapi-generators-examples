import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      include_relationships: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.array(ViewSchema))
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
    v.object({
      session_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      activeMSecs: v.optional(v.pipe(v.number(), v.integer())),
      additional: v.optional(v.string()),
      endTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      pageNumber: v.pipe(v.number(), v.integer()),
      startTime: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  )
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
