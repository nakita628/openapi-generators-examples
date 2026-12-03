import { os } from '@orpc/server'
import * as z from 'zod'

export const postCqactionsHtml = os
  .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
  .input(z.object({ authorizableId: z.string(), changelog: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
