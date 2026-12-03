import { oc } from '@orpc/contract'
import * as z from 'zod'
import { ImagePredictionSchema } from './components'

export const contract = {
  postProjectIdClassifyIterationsPublishedNameImage: oc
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
    .output(ImagePredictionSchema),
  postProjectIdClassifyIterationsPublishedNameImageNostore: oc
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
    .output(ImagePredictionSchema),
  postProjectIdClassifyIterationsPublishedNameUrl: oc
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
    .output(ImagePredictionSchema),
  postProjectIdClassifyIterationsPublishedNameUrlNostore: oc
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
    .output(ImagePredictionSchema),
  postProjectIdDetectIterationsPublishedNameImage: oc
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
    .output(ImagePredictionSchema),
  postProjectIdDetectIterationsPublishedNameImageNostore: oc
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
    .output(ImagePredictionSchema),
  postProjectIdDetectIterationsPublishedNameUrl: oc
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
    .output(ImagePredictionSchema),
  postProjectIdDetectIterationsPublishedNameUrlNostore: oc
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
    .output(ImagePredictionSchema),
}
