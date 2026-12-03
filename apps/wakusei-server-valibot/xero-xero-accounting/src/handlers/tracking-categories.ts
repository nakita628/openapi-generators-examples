import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      where: v.optional(v.string()),
      order: v.optional(v.string()),
      includeArchived: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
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
  .input(
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The Xero identifier for a tracking option e.g. dc54c220-0140-495a-b925-3246adc0075f',
          ),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The name of the tracking category e.g. Department, Region (max length = 100)',
          ),
        ),
      ),
      Option: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'The option name of the tracking option e.g. East, West (max length = 100)',
          ),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
          v.description('The status of a tracking category'),
        ),
      ),
      Options: v.optional(
        v.pipe(v.array(TrackingOptionSchema), v.description('See Tracking Options')),
      ),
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
  .input(
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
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
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The Xero identifier for a tracking option e.g. ae777a87-5ef3-4fa0-a4f0-d10e1f13073a',
          ),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
          v.description('The status of a tracking option'),
        ),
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
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description('The name of the tracking option e.g. Marketing, East (max length = 100)'),
        ),
      ),
      Status: v.optional(
        v.pipe(
          v.picklist(['ACTIVE', 'ARCHIVED', 'DELETED']),
          v.description('The status of a tracking option'),
        ),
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
  .input(
    v.object({
      TrackingCategoryID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      TrackingOptionID: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(TrackingOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
