import { os } from '@orpc/server'
import * as v from 'valibot'

export const postHooks = os
  .route({
    method: 'POST',
    path: '/hooks',
    successStatus: 201,
    successDescription: 'Successfully subscribed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteHooksId = os
  .route({
    method: 'DELETE',
    path: '/hooks/{id}',
    successDescription: 'Successfully cancelled callback',
  })
  .input(v.object({ id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
