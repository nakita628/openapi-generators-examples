import { os } from '@orpc/server'
import * as v from 'valibot'

export const get = os
  .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
  .input(v.object({ path: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPath = os
  .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
  .input(v.object({ path: v.pipe(v.string(), v.regex(/^(?!(api|feed)\/).*/)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
