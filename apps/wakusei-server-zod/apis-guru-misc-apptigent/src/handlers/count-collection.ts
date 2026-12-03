import { os } from '@orpc/server'
import { InputCollectionCountSchema, OutputNumberSchema } from '../components'

export const postCountCollection = os
  .route({
    method: 'POST',
    path: '/CountCollection',
    tags: ['Collections'],
    summary: 'Collections - Count collection',
    description: 'Count a collection of items',
  })
  .input(InputCollectionCountSchema)
  .output(OutputNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
