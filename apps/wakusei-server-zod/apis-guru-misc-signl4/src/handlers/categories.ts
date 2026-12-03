import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CategoryAugmentationSchema,
  CategoryInfoOptionsSchema,
  CategoryInfoSchema,
  CategoryMetricsSchema,
  CategorySubscriptionInfoSchema,
  KeywordMatchingTypeSchema,
} from '../components'

export const getCategoriesImages = os
  .route({
    method: 'GET',
    path: '/categories/images',
    tags: ['Categories'],
    summary:
      'Gets the names of all alert category images.\r\nYou can get the image by going to account.signl4.com/images/alerts/categoryImageName.svg',
    successDescription: 'Returns the alert categories.',
  })
  .output(z.array(z.string()))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTeamId = os
  .route({
    method: 'GET',
    path: '/categories/{teamId}',
    tags: ['Categories'],
    summary: 'Get all categories',
    description:
      'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7',
    successDescription: 'Returns the category infos',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(CategoryInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesTeamId = os
  .route({
    method: 'POST',
    path: '/categories/{teamId}',
    tags: ['Categories'],
    summary: 'Create a new category',
    description:
      'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7\r\n    {\r\n        "name": "Water",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "Any",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            }\r\n        ]\r\n    }',
    successStatus: 201,
    successDescription: 'Returns the newly created category',
  })
  .input(
    z.object({
      teamId: z.string(),
      augmentations: z.array(CategoryAugmentationSchema).nullable().exactOptional(),
      color: z.string().nullable().exactOptional(),
      id: z.string().nullable().exactOptional(),
      imageName: z.string().nullable().exactOptional(),
      isDefault: z.boolean().meta({ readOnly: true }).exactOptional(),
      keywordMatching: KeywordMatchingTypeSchema.exactOptional(),
      keywords: z.array(z.string()).nullable().exactOptional(),
      lastMatch: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      name: z.string().nullable().exactOptional(),
      options: CategoryInfoOptionsSchema.exactOptional(),
      order: z.int32().exactOptional(),
    }),
  )
  .output(CategoryInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTeamIdMetrics = os
  .route({
    method: 'GET',
    path: '/categories/{teamId}/metrics',
    tags: ['Categories'],
    summary: 'Get metrics for all categories',
    description:
      'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/metrics',
    successDescription: 'Returns a list of category metrics',
  })
  .input(z.object({ teamId: z.string() }))
  .output(z.array(CategoryMetricsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTeamIdCategoryId = os
  .route({
    method: 'GET',
    path: '/categories/{teamId}/{categoryId}',
    tags: ['Categories'],
    summary: 'Get a specific category',
    description:
      'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
    successDescription: 'Returns the category details',
  })
  .input(z.object({ teamId: z.string(), categoryId: z.string() }))
  .output(CategoryInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCategoriesTeamIdCategoryId = os
  .route({
    method: 'PUT',
    path: '/categories/{teamId}/{categoryId}',
    tags: ['Categories'],
    summary: 'Update an existing category',
    description:
      'Sample Request:\r\n            \r\n    PUT /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e\r\n    {\r\n        "name": "Water-Updated",\r\n        "imageName": "water.svg",\r\n        "color": "#0000cc",\r\n        "keywordMatching": "All",\r\n        "keywords": [\r\n            {\r\n                "value": "H2O"\r\n            },\r\n            {\r\n                "value": "Water"\r\n            },\r\n            {\r\n                "value": "Wet"\r\n            }\r\n        ]\r\n    }',
    successDescription: 'Returns the updated category',
  })
  .input(
    z.object({
      teamId: z.string(),
      categoryId: z.string(),
      augmentations: z.array(CategoryAugmentationSchema).nullable().exactOptional(),
      color: z.string().nullable().exactOptional(),
      id: z.string().nullable().exactOptional(),
      imageName: z.string().nullable().exactOptional(),
      isDefault: z.boolean().meta({ readOnly: true }).exactOptional(),
      keywordMatching: KeywordMatchingTypeSchema.exactOptional(),
      keywords: z.array(z.string()).nullable().exactOptional(),
      lastMatch: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      name: z.string().nullable().exactOptional(),
      options: CategoryInfoOptionsSchema.exactOptional(),
      order: z.int32().exactOptional(),
    }),
  )
  .output(CategoryInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCategoriesTeamIdCategoryId = os
  .route({
    method: 'DELETE',
    path: '/categories/{teamId}/{categoryId}',
    tags: ['Categories'],
    summary: 'Delete an existing category',
    description:
      'Sample Request:\r\n            \r\n    DELETE /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e',
    successDescription: 'If the delete operation was successful',
  })
  .input(z.object({ teamId: z.string(), categoryId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTeamIdCategoryIdMetrics = os
  .route({
    method: 'GET',
    path: '/categories/{teamId}/{categoryId}/metrics',
    tags: ['Categories'],
    summary: 'Get metrics for a specific category',
    description:
      'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/metrics',
    successDescription: 'Returns the category metrics',
  })
  .input(z.object({ teamId: z.string(), categoryId: z.string() }))
  .output(CategoryMetricsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesTeamIdCategoryIdSubscriptions = os
  .route({
    method: 'GET',
    path: '/categories/{teamId}/{categoryId}/subscriptions',
    tags: ['Categories'],
    summary: 'Get category subscriptions',
    description:
      'Sample Request:\r\n            \r\n    GET /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
    successDescription: 'Returns the category subscriptions',
  })
  .input(z.object({ teamId: z.string(), categoryId: z.string() }))
  .output(z.array(CategorySubscriptionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesTeamIdCategoryIdSubscriptions = os
  .route({
    method: 'POST',
    path: '/categories/{teamId}/{categoryId}/subscriptions',
    tags: ['Categories'],
    summary: 'Set category subscriptions',
    description:
      'Sample Request:\r\n            \r\n    POST /categories/cbb70402-1359-477f-ac92-0171cf2b5ff7/c0054336-cd89-4abf-882d-ba69b5adb25e/subscriptions\r\n    {\r\n    }',
    successDescription: 'Returns the updated category subscriptions',
  })
  .input(z.object({ teamId: z.string(), categoryId: z.string() }))
  .output(z.array(CategorySubscriptionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
