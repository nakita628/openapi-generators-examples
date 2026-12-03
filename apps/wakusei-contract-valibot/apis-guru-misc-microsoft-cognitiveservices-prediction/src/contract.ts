import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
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
      v.object({
        projectId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        publishedName: v.string(),
        application: v.optional(v.string()),
        url: v.pipe(
          v.string(),
          v.description('Url of the image.'),
          v.metadata({ readOnly: false }),
        ),
      }),
    )
    .output(ImagePredictionSchema),
}
