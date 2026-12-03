import { oc } from '@orpc/contract'
import * as z from 'zod'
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
    .input(z.string().meta({ examples: [null] }))
    .output(z.string().meta({ examples: [null] })),
  getPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'GET',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(z.object({ widgetId: z.string().meta({ examples: [null] }) }))
    .output(z.string().meta({ examples: [null] })),
  putPublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'PUT',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successDescription: 'successful operation',
    })
    .input(z.object({ widgetId: z.string().meta({ examples: [null] }) }))
    .output(z.string().meta({ examples: [null] })),
  deletePublicApiVersioningTest202609WidgetsWidgetId: oc
    .route({
      method: 'DELETE',
      path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
      tags: ['Basic'],
      successStatus: 204,
      successDescription: 'No content',
    })
    .input(z.object({ widgetId: z.string().meta({ examples: [null] }) })),
}
