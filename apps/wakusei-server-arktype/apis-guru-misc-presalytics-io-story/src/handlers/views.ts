import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ view_id: type('string.uuid') }))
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
  .input(type({ view_id: type('string.uuid') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
