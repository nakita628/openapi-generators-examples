import { os } from '@orpc/server'
import { InputCollectionSearchNumericSchema, OutputCollectionNumberSchema } from '../components'

export const postCollectionContainsNumber = os
  .route({
    method: 'POST',
    path: '/CollectionContainsNumber',
    tags: ['Collections'],
    summary: 'Collections - Contains number',
    description: 'Determine if a collection contains a specific number',
  })
  .input(InputCollectionSearchNumericSchema)
  .output(OutputCollectionNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
