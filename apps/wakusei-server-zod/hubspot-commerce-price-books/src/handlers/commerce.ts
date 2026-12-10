import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BatchResponsePriceBookItemResponseSchema,
  CollectionResponsePriceBookItemResponseForwardPagingSchema,
  CollectionResponsePriceBookResponseForwardPagingSchema,
  PriceBookAddProductRequestSchema,
  PriceBookCreateRequestSchema,
  PriceBookItemBatchUpdateInputSchema,
  PriceBookItemResponseSchema,
  PriceBookResponseSchema,
  PriceBookValidateResponseSchema,
  PricingUpdateRequestSchema,
  SimplePublicObjectIdSchema,
} from '../components'

export const getCommercePriceBooks202609PriceBooks = os
  .route({
    method: 'GET',
    path: '/commerce/price-books/2026-09/price-books',
    tags: ['Advanced'],
    summary: 'Retrieve price books',
    description:
      'Retrieve a list of price books available in your HubSpot account. This endpoint supports pagination and can return archived price books if specified. It is useful for accessing and managing pricing information across different products and services.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePriceBookResponseForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooks = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books',
    tags: ['Basic'],
    summary: 'Create price book',
    description:
      'Create a new price book in your HubSpot account. This endpoint allows you to define custom properties, a name, and supported currencies for the price book. A successful request will return the URL of the newly created resource.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(PriceBookCreateRequestSchema)
  .output(PriceBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommercePriceBooks202609PriceBooksPriceBookId = os
  .route({
    method: 'GET',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}',
    tags: ['Basic'],
    summary: 'Retrieve price book',
    description:
      'Retrieve a specific price book by its unique identifier in your HubSpot account. This endpoint allows you to access detailed information about a price book, including its status and supported currencies. It can be useful for managing and reviewing pricing strategies within your commerce system.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PriceBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommercePriceBooks202609PriceBooksPriceBookId = os
  .route({
    method: 'DELETE',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}',
    tags: ['Basic'],
    summary: 'Delete price book',
    description:
      'Delete a specific price book from your HubSpot account using its unique identifier. This operation will permanently remove the price book and its associated data, making it unavailable for future use.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommercePriceBooks202609PriceBooksPriceBookId = os
  .route({
    method: 'PATCH',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}',
    tags: ['Basic'],
    summary: 'Update price book',
    description:
      'Update an existing price book in your HubSpot account. This operation allows you to modify details such as the name, description, supported currencies, and custom properties of a price book. It is useful for keeping your price book information up to date with the latest changes.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      customProperties: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An object containing custom properties for the price book, where each key is a property name and the value is a string.',
          examples: [null],
        }),
      description: z
        .string()
        .meta({
          description: 'An object representing the description of the price book to be updated.',
          examples: [null],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({
          description: 'An object representing the name of the price book to be updated.',
          examples: [null],
        })
        .exactOptional(),
      supportedCurrencies: z
        .array(z.string().meta({ examples: [null] }))
        .meta({
          description:
            'An array of strings representing the currencies supported by the price book.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PriceBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdActivate = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/activate',
    tags: ['Basic'],
    summary: 'Activate price book',
    description:
      'Activate a specific price book in your HubSpot account. This operation changes the status of the price book to active, allowing it to be used in transactions and other operations. Ensure that the price book ID is correct before activation.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(PriceBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdDeactivate = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/deactivate',
    tags: ['Basic'],
    summary: 'Deactivate price book',
    description:
      'Deactivate a specific price book in your HubSpot account. This action changes the status of the price book to inactive, making it unavailable for use in transactions. Use this endpoint when you need to temporarily or permanently disable a price book without deleting it.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(PriceBookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItems = os
  .route({
    method: 'GET',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    tags: ['Items'],
    summary: 'List price book items',
    description:
      'Retrieve a list of items associated with a specific price book in your HubSpot account. This endpoint allows you to paginate through the items and specify which properties to include in the response. It is useful for managing and viewing the details of products linked to a particular price book.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      after: z
        .string()
        .meta({ examples: [null] })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(CollectionResponsePriceBookItemResponseForwardPagingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItems = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    tags: ['Items'],
    summary: 'Add price book items',
    description:
      'Add new items to a specified price book in your HubSpot account. This endpoint allows you to associate products with a price book by providing the necessary product details. It is useful for managing and updating the contents of your price books efficiently.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      productId: z
        .string()
        .meta({
          description:
            'The unique identifier of the product to be added to the price book. It is a string and is required.',
          examples: [null],
        }),
    }),
  )
  .output(PriceBookItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/archive',
    tags: ['Batch'],
    summary: 'Batch archive price book items',
    description:
      'Archive multiple items within a specified price book in a single batch operation. This endpoint is useful for managing large sets of price book items that need to be archived simultaneously, streamlining the process and reducing the number of individual requests.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      inputs: z
        .array(SimplePublicObjectIdSchema)
        .meta({
          description:
            'An array of SimplePublicObjectId objects, each representing a unique identifier for a public object. This property is required and is used to specify the objects involved in the batch operation.',
          examples: [null],
        }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/create',
    tags: ['Batch'],
    summary: 'Batch create price book items',
    description:
      'Create multiple items in a specified price book in a single batch operation. This endpoint is useful for efficiently adding a large number of items to a price book, reducing the need for multiple individual requests. The operation returns a batch response indicating the success or failure of each item creation.',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      inputs: z
        .array(PriceBookAddProductRequestSchema)
        .meta({
          description:
            'An array of PriceBookAddProductRequest objects, each representing a product to be added to the price book. This property is required.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePriceBookItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/update',
    tags: ['Batch'],
    summary: 'Batch update price book items',
    description:
      'Update multiple items in a specified price book in a single batch operation. This endpoint allows for efficient updates of price book items, making it useful for managing large sets of data within a price book. The operation returns a batch response indicating the success or failure of each item update.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      inputs: z
        .array(PriceBookItemBatchUpdateInputSchema)
        .meta({
          description:
            'An array of objects, each representing a price book item to be updated. Each object must conform to the PriceBookItemBatchUpdateInput schema.',
          examples: [null],
        }),
    }),
  )
  .output(BatchResponsePriceBookItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId = os
  .route({
    method: 'GET',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    tags: ['Items'],
    summary: 'Retrieve price book item',
    description:
      'Retrieve a specific item from a price book using its unique identifiers. This endpoint allows you to access detailed information about a particular item within a specified price book, including its properties and archived status if applicable.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      properties: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().meta({ examples: [null] })),
        )
        .meta({ examples: [null] })
        .exactOptional(),
    }),
  )
  .output(PriceBookItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId = os
  .route({
    method: 'DELETE',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    tags: ['Items'],
    summary: 'Delete price book item',
    description:
      'Remove a specific item from a price book in your HubSpot account. This operation is irreversible and will permanently delete the item identified by the given priceBookItemId from the price book specified by priceBookId.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId = os
  .route({
    method: 'PATCH',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    tags: ['Items'],
    summary: 'Update price book item',
    description:
      'Update a specific item within a price book in your HubSpot account. This operation allows you to modify details such as pricing, billing frequency, and custom properties for the specified item. Ensure that the item is identified correctly by its unique priceBookId and priceBookItemId.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      priceBookItemId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
      archived: z
        .stringbool()
        .meta({ examples: [null] })
        .exactOptional(),
      billingFrequency: z
        .enum([
          'ANNUALLY',
          'BIWEEKLY',
          'MONTHLY',
          'PER_FIVE_YEARS',
          'PER_FOUR_YEARS',
          'PER_SIX_MONTHS',
          'PER_THREE_YEARS',
          'PER_TWO_YEARS',
          'QUARTERLY',
          'WEEKLY',
        ])
        .meta({
          description:
            'An object specifying the frequency at which billing occurs for the price book item.',
          examples: [null],
        })
        .exactOptional(),
      billingPeriod: z
        .string()
        .meta({
          description:
            'An object specifying the period over which billing occurs for the price book item.',
          examples: [null],
        })
        .exactOptional(),
      customProperties: z
        .record(z.string(), z.string().meta({ examples: [null] }))
        .meta({
          description:
            'A map of custom property names to their values, allowing for additional customization of the price book item.',
          examples: [null],
        }),
      pricing: PricingUpdateRequestSchema.exactOptional(),
      status: z
        .enum(['active', 'inactive'])
        .meta({
          description: 'An object indicating the current status of the price book item.',
          examples: [null],
        })
        .exactOptional(),
    }),
  )
  .output(PriceBookItemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCommercePriceBooks202609PriceBooksPriceBookIdValidate = os
  .route({
    method: 'POST',
    path: '/commerce/price-books/2026-09/price-books/{priceBookId}/validate',
    tags: ['Basic'],
    summary: 'Validate price book',
    description:
      'Validate a specific price book in your HubSpot account. This endpoint checks the integrity and correctness of the price book identified by the given priceBookId. Use this to ensure that the price book meets all necessary criteria before proceeding with further operations.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      priceBookId: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ examples: [null] }),
    }),
  )
  .output(PriceBookValidateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
