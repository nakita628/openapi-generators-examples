import { os } from '@orpc/server'
import * as v from 'valibot'
import { TestListWidgetResponseSchema } from '../components'

export const getPublicApiVersioningTest202609Widgets = os
  .route({
    method: 'GET',
    path: '/public/api/versioning/test/2026-09/widgets',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .output(TestListWidgetResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPublicApiVersioningTest202609Widgets = os
  .route({
    method: 'POST',
    path: '/public/api/versioning/test/2026-09/widgets',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(v.pipe(v.string(), v.metadata({ examples: [null] })))
  .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPublicApiVersioningTest202609WidgetsWidgetId = os
  .route({
    method: 'GET',
    path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPublicApiVersioningTest202609WidgetsWidgetId = os
  .route({
    method: 'PUT',
    path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
    tags: ['Basic'],
    successDescription: 'successful operation',
  })
  .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .output(v.pipe(v.string(), v.metadata({ examples: [null] })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePublicApiVersioningTest202609WidgetsWidgetId = os
  .route({
    method: 'DELETE',
    path: '/public/api/versioning/test/2026-09/widgets/{widgetId}',
    tags: ['Basic'],
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(v.object({ widgetId: v.pipe(v.string(), v.metadata({ examples: [null] })) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
