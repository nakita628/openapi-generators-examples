import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  TrackingCategoriesSchema,
  TrackingCategorySchema,
  TrackingOptionSchema,
  TrackingOptionsSchema,
} from '../components'

export const getTrackingCategories = os
  .route({
    method: 'GET',
    path: '/TrackingCategories',
    tags: ['Accounting'],
    summary: 'Retrieves tracking categories and options',
    successDescription:
      'Success - return response of type TrackingCategories array of TrackingCategory',
  })
  .input(
    type({
      'where?': type('string'),
      'order?': type('string'),
      'includeArchived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTrackingCategories = os
  .route({
    method: 'PUT',
    path: '/TrackingCategories',
    tags: ['Accounting'],
    summary: 'Create tracking categories',
    successDescription:
      'Success - return response of type TrackingCategories array of newly created TrackingCategory',
  })
  .input(TrackingCategorySchema)
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTrackingCategoriesTrackingCategoryID = os
  .route({
    method: 'GET',
    path: '/TrackingCategories/{TrackingCategoryID}',
    tags: ['Accounting'],
    summary:
      'Retrieves specific tracking categories and options using a unique tracking category Id',
    successDescription:
      'Success - return response of type TrackingCategories array of specified TrackingCategory',
  })
  .input(type({ TrackingCategoryID: type('string.uuid') }))
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingCategoriesTrackingCategoryID = os
  .route({
    method: 'POST',
    path: '/TrackingCategories/{TrackingCategoryID}',
    tags: ['Accounting'],
    summary: 'Updates a specific tracking category',
    successDescription:
      'Success - return response of type TrackingCategories array of updated TrackingCategory',
  })
  .input(
    type({
      TrackingCategoryID: type('string.uuid'),
      'TrackingOptionID?': type('string.uuid').describe(
        'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
      ),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the tracking category e.g. Department, Region (max length = 100)'),
      'Option?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The option name of the tracking option e.g. East, West (max length = 100)'),
      'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
        'The status of a tracking category',
      ),
      'Options?': type(TrackingOptionSchema).array().describe('See Tracking Options'),
    }),
  )
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrackingCategoriesTrackingCategoryID = os
  .route({
    method: 'DELETE',
    path: '/TrackingCategories/{TrackingCategoryID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific tracking category',
    successDescription:
      'Success - return response of type TrackingCategories array of deleted TrackingCategory',
  })
  .input(type({ TrackingCategoryID: type('string.uuid') }))
  .output(TrackingCategoriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTrackingCategoriesTrackingCategoryIDOptions = os
  .route({
    method: 'PUT',
    path: '/TrackingCategories/{TrackingCategoryID}/Options',
    tags: ['Accounting'],
    summary: 'Creates options for a specific tracking category',
    successDescription:
      'Success - return response of type TrackingOptions array of options for a specified category',
  })
  .input(
    type({
      TrackingCategoryID: type('string.uuid'),
      'TrackingOptionID?': type('string.uuid').describe(
        'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
      ),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
      'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
        'The status of a tracking option',
      ),
    }),
  )
  .output(TrackingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID = os
  .route({
    method: 'POST',
    path: '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    tags: ['Accounting'],
    summary: 'Updates a specific option for a specific tracking category',
    successDescription:
      'Success - return response of type TrackingOptions array of options for a specified category',
  })
  .input(
    type({
      TrackingCategoryID: type('string.uuid'),
      TrackingOptionID: type('string.uuid'),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the tracking option e.g. Marketing, East (max length = 100)'),
      'Status?': type("'ACTIVE' | 'ARCHIVED' | 'DELETED'").describe(
        'The status of a tracking option',
      ),
    }),
  )
  .output(TrackingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTrackingCategoriesTrackingCategoryIDOptionsTrackingOptionID = os
  .route({
    method: 'DELETE',
    path: '/TrackingCategories/{TrackingCategoryID}/Options/{TrackingOptionID}',
    tags: ['Accounting'],
    summary: 'Deletes a specific option for a specific tracking category',
    successDescription:
      'Success - return response of type TrackingOptions array of remaining options for a specified category',
  })
  .input(type({ TrackingCategoryID: type('string.uuid'), TrackingOptionID: type('string.uuid') }))
  .output(TrackingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
