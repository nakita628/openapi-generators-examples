import { os } from '@orpc/server'
import {
  TemplatesAddRequestSchema,
  TemplatesDeleteRequestSchema,
  TemplatesInfoRequestSchema,
  TemplatesListRequestSchema,
  TemplatesListResponseSchema,
  TemplatesPublishRequestSchema,
  TemplatesRenderRequestSchema,
  TemplatesRenderResponseSchema,
  TemplatesTemplateSchema,
  TemplatesTimeSeriesRequestSchema,
  TemplatesTimeSeriesResponseSchema,
  TemplatesUpdateRequestSchema,
} from '../components'

export const postTemplatesAdd = os
  .route({
    method: 'POST',
    path: '/templates/add',
    tags: ['Templates'],
    summary: 'Add a new template',
    description: 'Creates a new email template with the specified content and settings.',
    successDescription: 'Success',
  })
  .input(TemplatesAddRequestSchema)
  .output(TemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesInfo = os
  .route({
    method: 'POST',
    path: '/templates/info',
    tags: ['Templates'],
    summary: 'Get template information',
    description: 'Retrieves information for an existing template.',
    successDescription: 'Success',
  })
  .input(TemplatesInfoRequestSchema)
  .output(TemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesUpdate = os
  .route({
    method: 'POST',
    path: '/templates/update',
    tags: ['Templates'],
    summary: 'Update an existing template',
    description:
      'Updates the code for an existing template. If null is provided for any fields, the values will remain unchanged.',
    successDescription: 'Success',
  })
  .input(TemplatesUpdateRequestSchema)
  .output(TemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesPublish = os
  .route({
    method: 'POST',
    path: '/templates/publish',
    tags: ['Templates'],
    summary: 'Publish a template',
    description:
      'Publishes the content for the template. Any new messages sent using this template will start using the content that was previously in draft.',
    successDescription: 'Success',
  })
  .input(TemplatesPublishRequestSchema)
  .output(TemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesDelete = os
  .route({
    method: 'POST',
    path: '/templates/delete',
    tags: ['Templates'],
    summary: 'Delete a template',
    description: 'Deletes an existing template.',
    successDescription: 'Success',
  })
  .input(TemplatesDeleteRequestSchema)
  .output(TemplatesTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesList = os
  .route({
    method: 'POST',
    path: '/templates/list',
    tags: ['Templates'],
    summary: 'List all templates',
    description: 'Returns a list of all templates available to this user.',
    successDescription: 'Success',
  })
  .input(TemplatesListRequestSchema)
  .output(TemplatesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesTimeSeries = os
  .route({
    method: 'POST',
    path: '/templates/time-series',
    tags: ['Templates'],
    summary: 'Get template time series data',
    description: 'Returns the recent history (hourly stats for the last 30 days) for a template.',
    successDescription: 'Success',
  })
  .input(TemplatesTimeSeriesRequestSchema)
  .output(TemplatesTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTemplatesRender = os
  .route({
    method: 'POST',
    path: '/templates/render',
    tags: ['Templates'],
    summary: 'Render a template',
    description:
      'Injects content and merge variables into a template, returning the HTML that results.',
    successDescription: 'Success',
  })
  .input(TemplatesRenderRequestSchema)
  .output(TemplatesRenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
