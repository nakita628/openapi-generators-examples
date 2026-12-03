import { os } from '@orpc/server'
import { type } from 'arktype'

export const postDataAttributesDelete = os
  .route({
    method: 'POST',
    path: '/dataAttributes.delete',
    tags: ['DataAttributes'],
    summary: 'Delete a data attribute',
    description: 'Delete a data attribute. Only admins can delete data attributes.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the data attribute.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
