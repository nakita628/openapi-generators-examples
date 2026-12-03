import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMultipleResponsesObject = os
  .route({ method: 'GET', path: '/multiple-responses/object', summary: 'Object' })
  .output(type({ 'hello?': 'string', 'there?': 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
