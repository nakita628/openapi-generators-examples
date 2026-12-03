import { os } from '@orpc/server'
import * as z from 'zod'

export const getMultipleResponsesObject = os
  .route({ method: 'GET', path: '/multiple-responses/object', summary: 'Object' })
  .output(z.object({ hello: z.string().exactOptional(), there: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
