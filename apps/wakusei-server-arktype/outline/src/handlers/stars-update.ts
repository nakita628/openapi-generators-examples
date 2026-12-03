import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ id: 'string.uuid', index: 'string' }))
  .output(type({ 'data?': StarSchema, 'policies?': type(PolicySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
