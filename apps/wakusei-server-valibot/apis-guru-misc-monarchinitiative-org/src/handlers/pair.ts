import { os } from '@orpc/server'
import * as v from 'valibot'

export const getPairSimJaccardId1Id2 = os
  .route({
    method: 'GET',
    path: '/pair/sim/jaccard/{id1}/{id2}',
    tags: ['pair/sim'],
    summary: 'Get pairwise similarity',
    successDescription: 'Success',
  })
  .input(v.object({ id2: v.string(), id1: v.string(), object_category: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
