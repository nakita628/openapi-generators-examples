import { os } from '@orpc/server'
import * as v from 'valibot'
import { DeleteVocabularyResponseSchema } from '../components'

export const postVocabularyRemoveInstanceIdVocabularyId = os
  .route({
    method: 'POST',
    path: '/vocabulary-remove/{InstanceId}/{VocabularyId}',
    description: 'Deletes the vocabulary that has the given identifier.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      VocabularyId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    }),
  )
  .output(DeleteVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
