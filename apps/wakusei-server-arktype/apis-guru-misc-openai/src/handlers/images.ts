import { os } from '@orpc/server'
import { CreateImageRequestSchema, ImagesResponseSchema } from '../components'

export const postImagesEdits = os
  .route({
    method: 'POST',
    path: '/images/edits',
    tags: ['OpenAI'],
    summary: 'Creates an edited or extended image given an original image and a prompt.',
  })
  .output(ImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImagesGenerations = os
  .route({
    method: 'POST',
    path: '/images/generations',
    tags: ['OpenAI'],
    summary: 'Creates an image given a prompt.',
  })
  .input(CreateImageRequestSchema)
  .output(ImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postImagesVariations = os
  .route({
    method: 'POST',
    path: '/images/variations',
    tags: ['OpenAI'],
    summary: 'Creates a variation of a given image.',
  })
  .output(ImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
