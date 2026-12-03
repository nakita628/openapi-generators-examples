import { os } from '@orpc/server'
import * as z from 'zod'

export const getPairSimJaccardId1Id2 = os
  .route({
    method: 'GET',
    path: '/pair/sim/jaccard/{id1}/{id2}',
    tags: ['pair/sim'],
    summary: 'Get pairwise similarity',
    successDescription: 'Success',
  })
  .input(
    z.object({ id2: z.string(), id1: z.string(), object_category: z.string().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
