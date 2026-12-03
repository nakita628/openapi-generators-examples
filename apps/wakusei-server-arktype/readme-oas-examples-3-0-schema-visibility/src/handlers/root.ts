import { os } from '@orpc/server'
import { type } from 'arktype'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
  })
  .input(type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }))
  .output(type({ 'id?': 'string', 'propWithReadOnly?': 'string', 'propWithWriteOnly?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
