import { os } from '@orpc/server'
import { type } from 'arktype'

export const getPairSimJaccardId1Id2 = os
  .route({
    method: 'GET',
    path: '/pair/sim/jaccard/{id1}/{id2}',
    tags: ['pair/sim'],
    summary: 'Get pairwise similarity',
    successDescription: 'Success',
  })
  .input(type({ id2: type('string'), id1: type('string'), 'object_category?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
