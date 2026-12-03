import { os } from '@orpc/server'
import * as v from 'valibot'

export const post = os
  .route({
    method: 'POST',
    path: '/',
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
  })
  .input(
    v.partial(
      v.object({
        id: v.string(),
        propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
        propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      }),
    ),
  )
  .output(
    v.partial(
      v.object({
        id: v.string(),
        propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
        propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
