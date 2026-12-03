import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(v.string()))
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
  .input(v.object({ teamId: v.string() }))
  .output(v.array(CategoryInfoSchema))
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
    v.object({
      teamId: v.string(),
      augmentations: v.optional(v.nullable(v.array(CategoryAugmentationSchema))),
      color: v.optional(v.nullable(v.string())),
      id: v.optional(v.nullable(v.string())),
      imageName: v.optional(v.nullable(v.string())),
      isDefault: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      keywordMatching: v.optional(KeywordMatchingTypeSchema),
      keywords: v.optional(v.nullable(v.array(v.string()))),
      lastMatch: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      options: v.optional(CategoryInfoOptionsSchema),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(v.object({ teamId: v.string() }))
  .output(v.array(CategoryMetricsSchema))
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
  .input(v.object({ teamId: v.string(), categoryId: v.string() }))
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
    v.object({
      teamId: v.string(),
      categoryId: v.string(),
      augmentations: v.optional(v.nullable(v.array(CategoryAugmentationSchema))),
      color: v.optional(v.nullable(v.string())),
      id: v.optional(v.nullable(v.string())),
      imageName: v.optional(v.nullable(v.string())),
      isDefault: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
      keywordMatching: v.optional(KeywordMatchingTypeSchema),
      keywords: v.optional(v.nullable(v.array(v.string()))),
      lastMatch: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
      ),
      name: v.optional(v.nullable(v.string())),
      options: v.optional(CategoryInfoOptionsSchema),
      order: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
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
  .input(v.object({ teamId: v.string(), categoryId: v.string() }))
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
  .input(v.object({ teamId: v.string(), categoryId: v.string() }))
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
  .input(v.object({ teamId: v.string(), categoryId: v.string() }))
  .output(v.array(CategorySubscriptionInfoSchema))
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
  .input(v.object({ teamId: v.string(), categoryId: v.string() }))
  .output(v.array(CategorySubscriptionInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
