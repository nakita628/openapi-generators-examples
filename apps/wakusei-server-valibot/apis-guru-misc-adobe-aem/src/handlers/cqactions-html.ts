import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCqactionsHtml = os
  .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
  .input(v.object({ authorizableId: v.string(), changelog: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
