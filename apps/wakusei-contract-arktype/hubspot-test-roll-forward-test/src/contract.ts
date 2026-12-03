import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .input(type('string'))
    .output(type('string')),
  getPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'GET',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(type({ widgetId: type('string') }))
    .output(type('string')),
  putPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'PUT',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(type({ widgetId: type('string') }))
    .output(type('string')),
  deletePublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'DELETE',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(type({ widgetId: type('string') })),
}
