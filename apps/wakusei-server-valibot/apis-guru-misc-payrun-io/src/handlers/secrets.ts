import { os } from '@orpc/server'
import { LinkCollectionSchema, LinkSchema } from '../components'

export const getSecrets = os
  .route({
    method: 'GET',
    path: '/Secrets',
    tags: ['Application'],
    summary: 'Get all Application secret links',
    description: 'Get all the Application secret links',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSecrets = os
  .route({
    method: 'POST',
    path: '/Secrets',
    tags: ['Application'],
    summary: 'Create a new Application secret',
    description: 'Create new Application secret using auto generated resource location key',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
