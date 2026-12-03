import { os } from '@orpc/server'
import { InputCollectionReplaceSchema, OutputCollectionResultSchema } from '../components'

export const postReplaceValuesInCollection = os
  .route({
    method: 'POST',
    path: '/ReplaceValuesInCollection',
    tags: ['Collections'],
    summary: 'Collections - Replace values in collection',
    description: 'Replace whole or partial strings in a collection',
  })
  .input(InputCollectionReplaceSchema)
  .output(OutputCollectionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
