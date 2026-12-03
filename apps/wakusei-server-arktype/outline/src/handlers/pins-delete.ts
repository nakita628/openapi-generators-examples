import { os } from '@orpc/server'
import { type } from 'arktype'

export const postPinsDelete = os
  .route({
    method: 'POST',
    path: '/pins.delete',
    tags: ['Pins'],
    summary: 'Delete a pin',
    description:
      'Remove a pin, un-pinning the document from its collection or the home screen. The document itself is not affected.',
  })
  .input(type({ id: type('string.uuid').describe('Unique identifier for the pin.') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
