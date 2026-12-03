import { os } from '@orpc/server'
import { type } from 'arktype'

export const postMockFail = os
  .route({ method: 'POST', path: '/mock/fail' })
  .output(type('unknown | unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMockMirrorBody = os
  .route({ method: 'POST', path: '/mock/mirror-body' })
  .output(type('unknown | unknown'))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
