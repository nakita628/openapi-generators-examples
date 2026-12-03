import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(
    v.object({
      view_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
  .input(
    v.object({
      view_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
