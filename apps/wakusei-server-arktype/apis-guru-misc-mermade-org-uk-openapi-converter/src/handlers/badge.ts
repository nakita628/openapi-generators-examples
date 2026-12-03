import { os } from '@orpc/server'
import { type } from 'arktype'

export const getBadge = os
  .route({
    method: 'GET',
    path: '/badge',
    tags: ['validation'],
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
  })
  .input(type({ url: type('string.url') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
