import { os } from '@orpc/server'
import * as z from 'zod'
import { ImagePredictionSchema } from '../components'

export const postProjectIdClassifyIterationsPublishedNameImage = os
  .route({
    method: 'POST',
    path: '/{projectId}/classify/iterations/{publishedName}/image',
    tags: ['ImagePredictionApi'],
    summary: 'Classify an image and saves the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdClassifyIterationsPublishedNameImageNostore = os
  .route({
    method: 'POST',
    path: '/{projectId}/classify/iterations/{publishedName}/image/nostore',
    tags: ['ImagePredictionApi'],
    summary: 'Classify an image without saving the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdClassifyIterationsPublishedNameUrl = os
  .route({
    method: 'POST',
    path: '/{projectId}/classify/iterations/{publishedName}/url',
    tags: ['ImagePredictionApi'],
    summary: 'Classify an image url and saves the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
      url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdClassifyIterationsPublishedNameUrlNostore = os
  .route({
    method: 'POST',
    path: '/{projectId}/classify/iterations/{publishedName}/url/nostore',
    tags: ['ImagePredictionApi'],
    summary: 'Classify an image url without saving the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
      url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdDetectIterationsPublishedNameImage = os
  .route({
    method: 'POST',
    path: '/{projectId}/detect/iterations/{publishedName}/image',
    tags: ['ImagePredictionApi'],
    summary: 'Detect objects in an image and saves the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdDetectIterationsPublishedNameImageNostore = os
  .route({
    method: 'POST',
    path: '/{projectId}/detect/iterations/{publishedName}/image/nostore',
    tags: ['ImagePredictionApi'],
    summary: 'Detect objects in an image without saving the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdDetectIterationsPublishedNameUrl = os
  .route({
    method: 'POST',
    path: '/{projectId}/detect/iterations/{publishedName}/url',
    tags: ['ImagePredictionApi'],
    summary: 'Detect objects in an image url and saves the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
      url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProjectIdDetectIterationsPublishedNameUrlNostore = os
  .route({
    method: 'POST',
    path: '/{projectId}/detect/iterations/{publishedName}/url/nostore',
    tags: ['ImagePredictionApi'],
    summary: 'Detect objects in an image url without saving the result.',
  })
  .input(
    z.object({
      projectId: z.uuid(),
      publishedName: z.string(),
      application: z.string().exactOptional(),
      url: z.string().meta({ description: 'Url of the image.', readOnly: false }),
    }),
  )
  .output(ImagePredictionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
