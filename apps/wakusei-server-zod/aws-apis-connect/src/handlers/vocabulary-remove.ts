import { os } from '@orpc/server'
import * as z from 'zod'
import { DeleteVocabularyResponseSchema } from '../components'

export const postVocabularyRemoveInstanceIdVocabularyId = os
  .route({
    method: 'POST',
    path: '/vocabulary-remove/{InstanceId}/{VocabularyId}',
    description: 'Deletes the vocabulary that has the given identifier.',
    successDescription: 'Success',
  })
  .input(
    z.object({ InstanceId: z.string().min(1).max(100), VocabularyId: z.string().min(1).max(500) }),
  )
  .output(DeleteVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
