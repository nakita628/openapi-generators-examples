import { os } from '@orpc/server'
import * as z from 'zod'
import { GetCategoryDetailsSchema } from '../components'

export const getCategories = os
  .route({
    method: 'GET',
    path: '/categories',
    tags: ['Ecommerce'],
    summary: 'Return all your categories',
    description:
      'Retrieve a paginated list of all ecommerce categories stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by category IDs, name, modification date, creation date, or deletion status. The response includes a `count` field with the total number of matching categories, and pagination defaults to 50 categories per page (maximum 100).',
    successDescription: 'All categories listed',
  })
  .input(
    z.object({
      limit: z.coerce.bigint().pipe(z.int64().max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      ids: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      name: z.string().exactOptional(),
      modifiedSince: z.string().exactOptional(),
      createdSince: z.string().exactOptional(),
      isDeleted: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      categories: z.array(GetCategoryDetailsSchema),
      count: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of categories', examples: [17655] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategories = os
  .route({
    method: 'POST',
    path: '/categories',
    tags: ['Ecommerce'],
    summary: 'Create/Update a category',
    description:
      'Create a new ecommerce category or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is set to `false` (the default), the endpoint performs an insert and returns `201`; if the category ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new category or `204` when an existing category is updated. The `name` field is mandatory for creation but optional for updates.',
    successStatus: 201,
    successDescription: 'Category created',
  })
  .input(
    z.object({
      deletedAt: z
        .string()
        .meta({
          description:
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
          examples: ['2017-05-12T12:30:00Z'],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: 'Unique Category ID as saved in the shop\n', examples: ['CAT123'] }),
      isDeleted: z
        .boolean()
        .meta({ description: "category deleted from the shop's database", examples: [true] })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description:
            '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
          examples: ['Electronics'],
        })
        .exactOptional(),
      updateEnabled: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Facilitate to update the existing category in the same request (updateEnabled = true)',
          examples: [false],
        })
        .exactOptional(),
      url: z
        .string()
        .meta({
          description: 'URL to the category',
          examples: ['http://mydomain.com/category/electronics'],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z
        .string()
        .meta({
          description: 'ID of the category when a new category is created',
          examples: ['CAT123'],
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCategoriesBatch = os
  .route({
    method: 'POST',
    path: '/categories/batch',
    tags: ['Ecommerce'],
    summary: 'Create categories in batch',
    description:
      'Create or update multiple ecommerce categories in a single request. The `categories` array accepts up to 100 category objects, each requiring a unique `id`. When `updateEnabled` is `false` (the default), all categories are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing categories are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated categories.',
    successStatus: 201,
    successDescription: 'Category created and updated',
  })
  .input(
    z.object({
      categories: z
        .array(
          z.object({
            deletedAt: z
              .string()
              .meta({
                description:
                  "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
                examples: ['2017-05-12T12:30:00Z'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'Unique Category ID as saved in the shop\n',
                examples: ['CAT123'],
              }),
            isDeleted: z
              .boolean()
              .meta({ description: "category deleted from the shop's database", examples: [true] })
              .exactOptional(),
            name: z
              .string()
              .meta({
                description:
                  '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
                examples: ['Electronics'],
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description: 'URL to the category',
                examples: ['http://mydomain.com/category/electronics'],
              })
              .exactOptional(),
          }),
        )
        .meta({ description: 'array of categories objects' }),
      updateEnabled: z
        .boolean()
        .meta({
          description:
            'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      createdCount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of the new created categories', examples: [7] })
        .exactOptional(),
      updatedCount: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Number of the existing categories updated', examples: [5] })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCategoriesId = os
  .route({
    method: 'GET',
    path: '/categories/{id}',
    tags: ['Ecommerce'],
    summary: 'Get a category details',
    description:
      'Retrieve the full details of a single ecommerce category by its unique ID. The response includes the category name, URL, creation and modification timestamps, and deletion status. Returns a `404` error if no category matches the provided ID.',
    successDescription: 'Category details',
  })
  .input(z.object({ id: z.string() }))
  .output(GetCategoryDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
