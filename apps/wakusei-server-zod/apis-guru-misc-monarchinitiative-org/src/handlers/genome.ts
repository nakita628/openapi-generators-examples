import { os } from '@orpc/server'
import * as z from 'zod'
import { SequenceFeatureSchema } from '../components'

export const getGenomeFeaturesWithinBuildReferenceBeginEnd = os
  .route({
    method: 'GET',
    path: '/genome/features/within/{build}/{reference}/{begin}/{end}',
    tags: ['genome/features'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }))
  .output(z.array(SequenceFeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
