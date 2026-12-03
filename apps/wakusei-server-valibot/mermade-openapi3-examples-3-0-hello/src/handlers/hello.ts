import { os } from '@orpc/server'
import * as v from 'valibot'

export const getHello = os
  .route({ method: 'GET', path: '/hello' })
  .input(v.object({ name: v.string() }))
  .output(v.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
