import { os } from '@orpc/server'
import * as v from 'valibot'

export const postMockFail = os
  .route({ method: 'POST', path: '/mock/fail' })
  .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMockMirrorBody = os
  .route({ method: 'POST', path: '/mock/mirror-body' })
  .output(v.union([v.any(), v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
