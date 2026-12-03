import { os } from '@orpc/server'
import { type } from 'arktype'

export const get = os
  .route({ method: 'GET', path: '/', tags: ['StaticResource'] })
  .input(type({ path: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPath = os
  .route({ method: 'GET', path: '/{path}', tags: ['StaticResource'] })
  .input(type({ path: type('string').and(/^(?!(api|feed)\/).*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
