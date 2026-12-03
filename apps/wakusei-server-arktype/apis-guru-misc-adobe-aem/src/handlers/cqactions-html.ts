import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCqactionsHtml = os
  .route({ method: 'POST', path: '/.cqactions.html', tags: ['cq'], successStatus: 201 })
  .input(type({ authorizableId: type('string'), changelog: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
