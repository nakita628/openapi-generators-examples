import { os } from '@orpc/server'
import * as v from 'valibot'
import { PolicySchema, StarSchema } from '../components'

export const postStarsUpdate = os
  .route({
    method: 'POST',
    path: '/stars.update',
    tags: ['Stars'],
    summary: 'Update a stars order in the sidebar',
    description:
      'Update the position of a starred document in the sidebar. The index parameter determines the display order relative to other starred documents.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      index: v.string(),
    }),
  )
  .output(v.partial(v.object({ data: StarSchema, policies: v.array(PolicySchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
