import { oc } from '@orpc/contract'
import * as v from 'valibot'
import { TestListWidgetResponseSchema } from './components'

export const contract = {
  getPublicApiVersioningTest202609Widgets: oc
    .route({
      method: 'GET',
      path: '/public/api/versioning/test/2026-09/widgets',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .output(TestListWidgetResponseSchema),
  postPublicApiVersioningTest202609Widgets: oc
    .route({
      method: 'POST',
      path: '/public/api/versioning/test/2026-09/widgets',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(v.pipe(v.string(), v.metadata({ examples: [null] })))
    .output(v.pipe(v.string(), v.metadata({ examples: [null] }))),
  getPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'GET',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(v.pipe(v.string(), v.metadata({ examples: [null] }))),
  putPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'PUT',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
    .output(v.pipe(v.string(), v.metadata({ examples: [null] }))),
  deletePublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'DELETE',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
}
