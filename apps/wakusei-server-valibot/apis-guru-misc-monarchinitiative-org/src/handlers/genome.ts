import { os } from '@orpc/server'
import * as v from 'valibot'
import { SequenceFeatureSchema } from '../components'

export const getGenomeFeaturesWithinBuildReferenceBeginEnd = os
  .route({
    method: 'GET',
    path: '/genome/features/within/{build}/{reference}/{begin}/{end}',
    tags: ['genome/features'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(v.object({ build: v.string(), reference: v.string(), begin: v.string(), end: v.string() }))
  .output(v.array(SequenceFeatureSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
