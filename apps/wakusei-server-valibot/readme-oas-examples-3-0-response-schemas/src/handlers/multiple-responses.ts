import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMultipleResponsesObject = os
  .route({ method: 'GET', path: '/multiple-responses/object', summary: 'Object' })
  .output(v.partial(v.object({ hello: v.string(), there: v.string() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
