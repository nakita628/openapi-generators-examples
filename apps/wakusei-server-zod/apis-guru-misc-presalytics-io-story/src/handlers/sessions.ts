import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ session_id: z.uuid(), include_relationships: z.stringbool().exactOptional() }))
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
  .input(z.object({ session_id: z.uuid() }))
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
  .input(z.object({ session_id: z.uuid() }))
  .output(z.array(ViewSchema))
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
    z.object({
      session_id: z.uuid(),
      activeMSecs: z.int().exactOptional(),
      additional: z.string().exactOptional(),
      endTime: z.iso.datetime({ offset: true }),
      pageNumber: z.int(),
      startTime: z.iso.datetime({ offset: true }),
    }),
  )
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
