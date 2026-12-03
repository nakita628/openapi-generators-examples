import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeleteVocabularyResponseSchema } from '../components'

export const postVocabularyRemoveInstanceIdVocabularyId = os
  .route({
    method: 'POST',
    path: '/vocabulary-remove/{InstanceId}/{VocabularyId}',
    description: 'Deletes the vocabulary that has the given identifier.',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      VocabularyId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters')),
    }),
  )
  .output(DeleteVocabularyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
