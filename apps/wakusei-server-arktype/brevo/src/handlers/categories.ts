import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'sort?': type("'asc' | 'desc'"),
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'name?': type('string'),
      'modifiedSince?': type('string'),
      'createdSince?': type('string'),
      'isDeleted?': type('string'),
    }),
  )
  .output(
    type({
      categories: type(GetCategoryDetailsSchema).array(),
      count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of categories'),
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
    type({
      'deletedAt?': type('string').describe(
        "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
      ),
      id: type('string').describe('Unique Category ID as saved in the shop\n'),
      'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
      'name?': type('string').describe(
        '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing category in the same request (updateEnabled = true)',
      ),
      'url?': type('string').describe('URL to the category'),
    }),
  )
  .output(
    type({ 'id?': type('string').describe('ID of the category when a new category is created') }),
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
    type({
      categories: type(
        type({
          'deletedAt?': type('string').describe(
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
          ),
          id: type('string').describe('Unique Category ID as saved in the shop\n'),
          'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
          'name?': type('string').describe(
            '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
          ),
          'url?': type('string').describe('URL to the category'),
        }),
      )
        .array()
        .describe('array of categories objects'),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing categories in the same request (updateEnabled = true)',
      ),
    }),
  )
  .output(
    type({
      'createdCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the new created categories'),
      'updatedCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the existing categories updated'),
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
  .input(type({ id: type('string') }))
  .output(GetCategoryDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
