import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAddress = os
  .route({ method: 'GET', path: '/{address}' })
  .input(v.object({ address: v.string() }))
  .output(v.partial(v.object({ description: v.string(), trap: v.boolean() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
