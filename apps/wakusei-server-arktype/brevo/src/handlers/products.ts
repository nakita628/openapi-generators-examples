import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetProductDetailsSchema } from '../components'

export const getProducts = os
  .route({
    method: 'GET',
    path: '/products',
    tags: ['Ecommerce'],
    summary: 'Return all your products',
    description:
      'Retrieve a paginated list of all ecommerce products stored in your Brevo account. Results are sorted by creation date in descending order by default, and can be filtered by product IDs, name (minimum 3 characters), price range, category IDs, modification date, creation date, or deletion status. Use the `search` parameter to query across SKU, name, and ID simultaneously — results are prioritized as exact SKU match > SKU prefix match > name match > ID match. Pagination defaults to 50 products per page (maximum 1000), and the response includes a `count` field with the total number of matching products.',
    successDescription: 'All products listed',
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
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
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
      'search?': type('string'),
      'name?': type('string'),
      'price[lte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[gte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[lt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[gt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[eq]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'price[ne]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[lte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[gte]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[lt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[gt]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[eq]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'alternativePrice[ne]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'modifiedSince?': type('string'),
      'createdSince?': type('string'),
      'sortByField?': type("'created_at' | 'name' | 'price' | 'id'"),
      'isDeleted?': type('string'),
    }),
  )
  .output(
    type({
      count: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of products'),
      products: type(GetProductDetailsSchema).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProducts = os
  .route({
    method: 'POST',
    path: '/products',
    tags: ['Ecommerce'],
    summary: 'Create/Update a product',
    description:
      'Create a new ecommerce product or update an existing one, identified by the mandatory `id` field. When `updateEnabled` is `false` (the default), the endpoint inserts a new product and returns `201`; if the product ID already exists, a `400` error is returned. When `updateEnabled` is `true`, the endpoint performs an upsert, returning `201` for a new product or `204` for an update. The `name` field is mandatory for creation but optional for updates. Product images are downloaded, validated (max 5 MB, formats: jpeg, jpg, png, bmp, gif, webp), and re-hosted on S3. The `metaInfo` object supports up to 20 keys with a cumulative size limit of approximately 1000 KB.',
    successStatus: 201,
    successDescription: 'Product created',
  })
  .input(
    type({
      'brand?': type('string')
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Brand of the product'),
      'categories?': type('string[]').describe('Category ID-s of the product'),
      'deletedAt?': type('string').describe(
        "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
      ),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'))
        .describe('Description of the product'),
      id: type('string').describe('Product ID for which you requested the details'),
      'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
      'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
      'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
        'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
      ),
      name: type('string').describe(
        '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
      ),
      'parentId?': type('string').describe('Parent product id of the product'),
      'price?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Price of the product'),
      'alternativePrice?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Alternative price of the product'),
      'sku?': type('string').describe('Product identifier from the shop'),
      'stock?': type('number').describe(
        "Current stock value of the product from the shop's database",
      ),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing product in the same request (updateEnabled = true)',
      ),
      'url?': type('string').describe('URL to the product'),
    }),
  )
  .output(
    type({ 'id?': type('string').describe('ID of the product when a new product is created') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductsBatch = os
  .route({
    method: 'POST',
    path: '/products/batch',
    tags: ['Ecommerce'],
    summary: 'Create products in batch',
    description:
      'Create or update multiple ecommerce products in a single request. The `products` array accepts up to 100 product objects for creation (or up to 1000 when `updateEnabled` is `true` and the account has an increased limit). Each product requires a unique `id` and `name` (name is mandatory for creation only). When `updateEnabled` is `false`, all products are inserted as new; if any ID already exists, a `400` error is returned. When `updateEnabled` is `true`, existing products are updated and new ones are created via upsert. Duplicate IDs within the same request payload are rejected. The response returns the count of created and updated products.',
    successStatus: 201,
    successDescription: 'Products created and updated',
  })
  .input(
    type({
      products: type(
        type({
          'brand?': type('string')
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('Brand of the product'),
          'categories?': type('string[]').describe('Category ID-s of the product'),
          'deletedAt?': type('string').describe(
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
          ),
          'description?': type('string')
            .narrow(
              (data, ctx) => [...data].length <= 3000 || ctx.mustBe('at most 3000 characters'),
            )
            .describe('Description of the product'),
          id: type('string').describe('Product ID for which you requested the details'),
          'imageUrl?': type('string').describe('Absolute URL to the cover image of the product'),
          'isDeleted?': type('boolean').describe("product deleted from the shop's database"),
          'metaInfo?': type({ '[string]': 'string | number.integer' }).describe(
            'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
          ),
          name: type('string').describe(
            '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
          ),
          'parentId?': type('string').describe('Parent product id of the product'),
          'price?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Price of the product'),
          'alternativePrice?': type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Alternative price of the product'),
          'sku?': type('string').describe('Product identifier from the shop'),
          'stock?': type('number').describe(
            "Current stock value of the product from the shop's database",
          ),
          'url?': type('string').describe('URL to the product'),
        }),
      )
        .array()
        .describe('array of products objects'),
      'updateEnabled?': type('boolean').describe(
        'Facilitate to update the existing products in the same request (updateEnabled = true)',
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
        .describe('Number of the new created products'),
      'updatedCount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Number of the existing products updated'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProductsId = os
  .route({
    method: 'GET',
    path: '/products/{id}',
    tags: ['Ecommerce'],
    summary: "Get a product's details",
    description:
      'Retrieve the full details of a single ecommerce product by its unique ID. The response includes the product name, price, SKU, URL, image URLs (original and thumbnails), categories, stock level, meta information, creation and modification timestamps, and deletion status. Returns a `404` error if no product matches the provided ID.',
    successDescription: 'Product details',
  })
  .input(type({ id: type('string') }))
  .output(GetProductDetailsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProductsIdAlertsType = os
  .route({
    method: 'POST',
    path: '/products/{id}/alerts/{type}',
    tags: ['Ecommerce'],
    summary: 'Create a product alert for a contact',
    description:
      'Register a contact to receive an alert for a specific product event, such as `back_in_stock`. At least one contact identifier (`ext_id`, `email`, or `sms`) must be provided; when multiple are given, priority is `ext_id` > `email` > `sms`. Returns a `404` error if the product ID does not exist, and a `403` error if product alerts are not enabled for the account.',
    successStatus: 204,
    successDescription: 'Product alert was created',
  })
  .input(
    type({
      id: type('string'),
      type: type("'back_in_stock'"),
      'contactIdentifiers?': type({
        'email?': type('string.email').describe('Email address of the contact'),
        'ext_id?': type('string').describe('Contact ID in your system'),
        'sms?': type('string').describe('Sms of the contact'),
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
