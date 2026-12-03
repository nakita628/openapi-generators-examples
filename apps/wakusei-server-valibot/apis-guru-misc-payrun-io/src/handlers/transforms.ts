import { os } from '@orpc/server'
import { LinkCollectionSchema, LinkSchema, TransformDefinitionSchema } from '../components'

export const getTransforms = os
  .route({
    method: 'GET',
    path: '/Transforms',
    tags: ['Reports'],
    summary: 'Gets all transform definitions',
    description: 'Get links to all saved transform definitions under authorised application',
    successDescription: 'The link collection object.',
  })
  .output(LinkCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTransforms = os
  .route({
    method: 'POST',
    path: '/Transforms',
    tags: ['Reports'],
    summary: 'Create a new transform definition',
    description: 'Creates a new transform defintion object',
    successStatus: 201,
    successDescription: 'The link object.',
  })
  .input(TransformDefinitionSchema)
  .output(LinkSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
