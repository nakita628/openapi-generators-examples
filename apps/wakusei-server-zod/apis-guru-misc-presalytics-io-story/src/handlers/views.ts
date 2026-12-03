import { os } from '@orpc/server'
import * as z from 'zod'
import { ViewSchema } from '../components'

export const getViewsViewId = os
  .route({
    method: 'GET',
    path: '/views/{view_id}',
    tags: ['Views'],
    summary: 'Views: Get View',
    description: 'Get view meta data',
    successDescription: 'A List of session views',
  })
  .input(z.object({ view_id: z.uuid() }))
  .output(ViewSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteViewsViewId = os
  .route({
    method: 'DELETE',
    path: '/views/{view_id}',
    tags: ['Views'],
    summary: 'Views: Delete by Id',
    description: 'Remove a view and dependant data.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ view_id: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
