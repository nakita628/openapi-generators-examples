import { os } from '@orpc/server'
import { type } from 'arktype'

export const getContentPath = os
  .route({ method: 'GET', path: '/content/{path}', tags: ['StaticResource'] })
  .input(type({ path: type('string').and(/^(?!\/*api\/).*/) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
