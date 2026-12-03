import { os } from '@orpc/server'
import { type } from 'arktype'

export const postTemplatesDelete = os
  .route({
    method: 'POST',
    path: '/templates.delete',
    tags: ['Templates'],
    summary: 'Delete a template',
    description:
      'Delete a template by its unique identifier. This will soft-delete the template, it can be restored later.',
  })
  .input(
    type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    }),
  )
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
