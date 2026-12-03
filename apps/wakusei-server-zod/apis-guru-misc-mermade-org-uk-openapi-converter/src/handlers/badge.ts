import { os } from '@orpc/server'
import * as z from 'zod'

export const getBadge = os
  .route({
    method: 'GET',
    path: '/badge',
    tags: ['validation'],
    summary: "Return a redirect to a badge svg file depending on a source definition's validity",
  })
  .input(z.object({ url: z.url() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
