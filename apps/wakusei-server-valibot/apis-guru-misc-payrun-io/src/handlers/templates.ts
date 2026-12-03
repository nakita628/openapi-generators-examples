import { os } from '@orpc/server'
import { LinkCollectionSchema } from '../components'

export const getTemplates = os
  .route({
    method: 'GET',
    path: '/Templates',
    tags: ['Templates'],
    summary: 'Get a list of all available data object tempaltes',
    description: 'Returns a collection of links to all the available data object templates',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
