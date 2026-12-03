import { os } from '@orpc/server'
import * as z from 'zod'

export const postMockFail = os
  .route({ method: 'POST', path: '/mock/fail' })
  .output(z.union([z.any(), z.any()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMockMirrorBody = os
  .route({ method: 'POST', path: '/mock/mirror-body' })
  .output(z.union([z.any(), z.any()]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
