import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.maxValue(1000n),
          ),
          '50',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '0',
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      ids: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      search: v.optional(v.string()),
      name: v.optional(v.string()),
      'price[lte]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price[gte]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price[lt]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price[gt]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price[eq]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'price[ne]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[lte]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[gte]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[lt]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[gt]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[eq]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      'alternativePrice[ne]': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      categories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      modifiedSince: v.optional(v.string()),
      createdSince: v.optional(v.string()),
      sortByField: v.optional(v.picklist(['created_at', 'name', 'price', 'id'])),
      isDeleted: v.optional(v.string()),
    }),
  )
  .output(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Number of products'),
        v.metadata({ examples: [17655] }),
      ),
      products: v.array(GetProductDetailsSchema),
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
    v.object({
      brand: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('Brand of the product'),
          v.metadata({ examples: ['Adidas'] }),
        ),
      ),
      categories: v.optional(
        v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
      ),
      deletedAt: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
          ),
          v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(3000)),
          v.description('Description of the product'),
          v.metadata({ examples: ['Shoes for sports'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('Product ID for which you requested the details'),
        v.metadata({ examples: ['P11'] }),
      ),
      imageUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('Absolute URL to the cover image of the product'),
          v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
        ),
      ),
      isDeleted: v.optional(
        v.pipe(
          v.boolean(),
          v.description("product deleted from the shop's database"),
          v.metadata({ examples: [true] }),
        ),
      ),
      metaInfo: v.optional(
        v.pipe(
          v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
          v.description(
            'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
          ),
          v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
        ),
        v.metadata({ examples: ['Iphone 11'] }),
      ),
      parentId: v.optional(v.pipe(v.string(), v.description('Parent product id of the product'))),
      price: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Price of the product'),
        ),
      ),
      alternativePrice: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
          v.description('Alternative price of the product'),
        ),
      ),
      sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
      stock: v.optional(
        v.pipe(
          v.number(),
          v.description("Current stock value of the product from the shop's database"),
          v.metadata({ examples: [100] }),
        ),
      ),
      updateEnabled: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'Facilitate to update the existing product in the same request (updateEnabled = true)',
        ),
        v.metadata({ examples: [false] }),
      ),
      url: v.optional(
        v.pipe(
          v.string(),
          v.description('URL to the product'),
          v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(
          v.string(),
          v.description('ID of the product when a new product is created'),
          v.metadata({ examples: ['P11'] }),
        ),
      }),
    ),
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
    v.object({
      products: v.pipe(
        v.array(
          v.object({
            brand: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(128)),
                v.description('Brand of the product'),
                v.metadata({ examples: ['Adidas'] }),
              ),
            ),
            categories: v.optional(
              v.pipe(v.array(v.string()), v.description('Category ID-s of the product')),
            ),
            deletedAt: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the product deleted from the shop's database",
                ),
                v.metadata({ examples: ['2017-05-12T12:30:00Z'] }),
              ),
            ),
            description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(3000)),
                v.description('Description of the product'),
                v.metadata({ examples: ['Shoes for sports'] }),
              ),
            ),
            id: v.pipe(
              v.string(),
              v.description('Product ID for which you requested the details'),
              v.metadata({ examples: ['P11'] }),
            ),
            imageUrl: v.optional(
              v.pipe(
                v.string(),
                v.description('Absolute URL to the cover image of the product'),
                v.metadata({ examples: ['http://mydomain.com/product-absoulte-url/img.jpeg'] }),
              ),
            ),
            isDeleted: v.optional(
              v.pipe(
                v.boolean(),
                v.description("product deleted from the shop's database"),
                v.metadata({ examples: [true] }),
              ),
            ),
            metaInfo: v.optional(
              v.pipe(
                v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
                v.description(
                  'Meta data of product such as description, vendor, producer, stock level. The total characters of cumulative metaInfo shall not exceed **20000 characters**.',
                ),
                v.metadata({ examples: [{ brand: 'addidas', description: 'Shoes for sports' }] }),
              ),
            ),
            name: v.pipe(
              v.string(),
              v.description(
                '**Mandatory in case of creation**. Name of the product, as displayed in the shop',
              ),
              v.metadata({ examples: ['Iphone 11'] }),
            ),
            parentId: v.optional(
              v.pipe(v.string(), v.description('Parent product id of the product')),
            ),
            price: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Price of the product'),
              ),
            ),
            alternativePrice: v.optional(
              v.pipe(
                v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
                v.description('Alternative price of the product'),
              ),
            ),
            sku: v.optional(v.pipe(v.string(), v.description('Product identifier from the shop'))),
            stock: v.optional(
              v.pipe(
                v.number(),
                v.description("Current stock value of the product from the shop's database"),
                v.metadata({ examples: [100] }),
              ),
            ),
            url: v.optional(
              v.pipe(
                v.string(),
                v.description('URL to the product'),
                v.metadata({ examples: ['http://mydomain.com/product/electronics/product1'] }),
              ),
            ),
          }),
        ),
        v.description('array of products objects'),
      ),
      updateEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Facilitate to update the existing products in the same request (updateEnabled = true)',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        createdCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of the new created products'),
          v.metadata({ examples: [7] }),
        ),
        updatedCount: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Number of the existing products updated'),
          v.metadata({ examples: [5] }),
        ),
      }),
    ),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      type: v.literal('back_in_stock'),
      contactIdentifiers: v.optional(
        v.partial(
          v.object({
            email: v.pipe(
              v.pipe(v.string(), v.email()),
              v.description('Email address of the contact'),
              v.metadata({ examples: ['elly@example.com'] }),
            ),
            ext_id: v.pipe(
              v.string(),
              v.description('Contact ID in your system'),
              v.metadata({ examples: ['ExternalId'] }),
            ),
            sms: v.pipe(
              v.string(),
              v.description('Sms of the contact'),
              v.metadata({ examples: ['+91xxxxxxxxxx'] }),
            ),
          }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
