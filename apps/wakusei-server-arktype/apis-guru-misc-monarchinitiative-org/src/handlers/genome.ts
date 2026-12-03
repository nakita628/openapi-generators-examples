import { os } from '@orpc/server'
import { type } from 'arktype'
import { SequenceFeatureSchema } from '../components'

export const getGenomeFeaturesWithinBuildReferenceBeginEnd = os
  .route({
    method: 'GET',
    path: '/genome/features/within/{build}/{reference}/{begin}/{end}',
    tags: ['genome/features'],
    summary: 'Returns list of matches',
    successDescription: 'Success',
  })
  .input(
    type({
      build: type('string'),
      reference: type('string'),
      begin: type('string'),
      end: type('string'),
    }),
  )
  .output(type(SequenceFeatureSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
