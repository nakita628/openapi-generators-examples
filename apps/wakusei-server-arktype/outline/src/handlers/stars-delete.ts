import { os } from '@orpc/server'
import { type } from 'arktype'

export const postStarsDelete = os
  .route({
    method: 'POST',
    path: '/stars.delete',
    tags: ['Stars'],
    summary: 'Delete a star',
    description:
      "Remove a star from a document, removing it from the user's starred documents list in the sidebar.",
  })
  .input(type({ id: 'string.uuid' }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
