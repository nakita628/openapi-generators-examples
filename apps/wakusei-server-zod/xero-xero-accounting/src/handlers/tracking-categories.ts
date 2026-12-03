import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      where: z.string().exactOptional(),
      order: z.string().exactOptional(),
      includeArchived: z.stringbool().exactOptional(),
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
  .input(z.object({ TrackingCategoryID: z.uuid() }))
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
    z.object({
      TrackingCategoryID: z.uuid(),
      TrackingOptionID: z
        .uuid()
        .meta({
          description:
            'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
        })
        .exactOptional(),
      Name: z
        .string()
        .max(100)
        .meta({
          description:
            'The name of the tracking category e.g. Department, Region (max length = 100)',
        })
        .exactOptional(),
      Option: z
        .string()
        .max(100)
        .meta({
          description: 'The option name of the tracking option e.g. East, West (max length = 100)',
        })
        .exactOptional(),
      Status: z
        .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
        .meta({ description: 'The status of a tracking category' })
        .exactOptional(),
      Options: z
        .array(TrackingOptionSchema)
        .meta({ description: 'See Tracking Options' })
        .exactOptional(),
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
  .input(z.object({ TrackingCategoryID: z.uuid() }))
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
    z.object({
      TrackingCategoryID: z.uuid(),
      TrackingOptionID: z
        .uuid()
        .meta({
          description:
            'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
        })
        .exactOptional(),
      Name: z
        .string()
        .max(100)
        .meta({
          description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
        })
        .exactOptional(),
      Status: z
        .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
        .meta({ description: 'The status of a tracking option' })
        .exactOptional(),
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
    z.object({
      TrackingCategoryID: z.uuid(),
      TrackingOptionID: z.uuid(),
      Name: z
        .string()
        .max(100)
        .meta({
          description: 'The name of the tracking option e.g. Marketing, East (max length = 100)',
        })
        .exactOptional(),
      Status: z
        .enum(['ACTIVE', 'ARCHIVED', 'DELETED'])
        .meta({ description: 'The status of a tracking option' })
        .exactOptional(),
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
  .input(z.object({ TrackingCategoryID: z.uuid(), TrackingOptionID: z.uuid() }))
  .output(TrackingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
