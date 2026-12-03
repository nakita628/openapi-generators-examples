import { os } from '@orpc/server'
import { InputCollectionConversionSchema, OutputStringSchema } from '../components'

export const postCollectionToJSON = os
  .route({
    method: 'POST',
    path: '/CollectionToJSON',
    tags: ['Collections'],
    summary: 'Collections - Collection to JSON',
    description: 'Convert a collection to a named JSON object',
  })
  .input(InputCollectionConversionSchema)
  .output(OutputStringSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
