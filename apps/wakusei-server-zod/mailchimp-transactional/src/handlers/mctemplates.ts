import { os } from '@orpc/server'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesInfoResponseSchema,
  MctemplatesListRequestSchema,
  MctemplatesListResponseSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesRenderResponseSchema,
  MctemplatesTimeSeriesRequestSchema,
  MctemplatesTimeSeriesResponseSchema,
} from '../components'

export const postMctemplatesInfo = os
  .route({
    method: 'POST',
    path: '/mctemplates/info',
    tags: ['MC Templates'],
    summary: 'Get Mailchimp Transactional template information',
    description:
      'Returns complete information about a Mailchimp Transactional template including draft and published versions',
    successDescription: 'Success',
  })
  .input(MctemplatesInfoRequestSchema)
  .output(MctemplatesInfoResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMctemplatesList = os
  .route({
    method: 'POST',
    path: '/mctemplates/list',
    tags: ['MC Templates'],
    summary: 'List Mailchimp Transactional templates',
    description:
      'Returns a list of all Mailchimp Transactional templates for the authenticated user',
    successDescription: 'Success',
  })
  .input(MctemplatesListRequestSchema)
  .output(MctemplatesListResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMctemplatesRender = os
  .route({
    method: 'POST',
    path: '/mctemplates/render',
    tags: ['MC Templates'],
    summary: 'Render a Mailchimp Transactional template',
    description: 'Renders a Mailchimp Transactional template with optional merge variables',
    successDescription: 'Success',
  })
  .input(MctemplatesRenderRequestSchema)
  .output(MctemplatesRenderResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMctemplatesTimeSeries = os
  .route({
    method: 'POST',
    path: '/mctemplates/time-series',
    tags: ['MC Templates'],
    summary: 'Get Mailchimp Transactional template time series',
    description:
      'Returns hourly stats for the last 30 days for a Mailchimp Transactional template. Returns an empty array if the template exists but has never been used to send messages.',
    successDescription: 'Success',
  })
  .input(MctemplatesTimeSeriesRequestSchema)
  .output(MctemplatesTimeSeriesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
