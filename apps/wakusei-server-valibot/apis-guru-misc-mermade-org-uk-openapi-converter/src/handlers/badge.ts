import { os } from '@orpc/server'
import * as v from 'valibot'

export const getBadge = os
  .route({
    method: 'GET',
    path: '/badge',
    tags: ['validation'],
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
  })
  .input(v.object({ url: v.pipe(v.string(), v.url()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
