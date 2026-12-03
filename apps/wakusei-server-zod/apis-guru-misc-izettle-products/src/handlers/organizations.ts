import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CategoryDTOSchema,
  CategoryResponseSchema,
  DiscountResponseSchema,
  FullProductUpdateRequestSchema,
  ImportResponseSchema,
  LibraryImagesResponseSchema,
  LibraryResponseSchema,
  MetadataDTOSchema,
  OnlinePropertiesSchema,
  PresentationDTOSchema,
  PriceSchema,
  ProductCountResponseSchema,
  ProductResponseSchema,
  SlugResponseSchema,
  VariantDTOSchema,
  VariantOptionDefinitionsSchema,
  VariantOptionsResponseSchema,
} from '../components'

export const getOrganizationsOrganizationUuidCategoriesV2 = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/categories/v2',
    tags: ['categories'],
    summary: 'Retrieve all categories',
    successDescription: 'List of all categories',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(CategoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationUuidCategoriesV2 = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationUuid}/categories/v2',
    tags: ['categories'],
    summary: 'Create a new category',
    successStatus: 201,
    successDescription: 'Category created',
  })
  .input(z.object({ organizationUuid: z.uuid(), categories: z.array(CategoryDTOSchema) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuid = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationUuid}/categories/v2/{categoryUuid}',
    tags: ['categories'],
    summary: 'Delete a category',
    successStatus: 204,
    successDescription: 'Category deleted',
  })
  .input(z.object({ organizationUuid: z.uuid(), categoryUuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchOrganizationsOrganizationUuidCategoriesV2CategoryUuid = os
  .route({
    method: 'PATCH',
    path: '/organizations/{organizationUuid}/categories/v2/{categoryUuid}',
    tags: ['categories'],
    summary: 'Rename a category',
    successStatus: 204,
    successDescription: 'Category renamed',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      categoryUuid: z.uuid(),
      name: z
        .string()
        .regex(/\S|\S.*\S/)
        .min(1)
        .max(100),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidDiscounts = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/discounts',
    tags: ['discounts'],
    summary: 'Retrieve all discounts',
    successDescription: 'List of all discounts',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(z.array(DiscountResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationUuidDiscounts = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationUuid}/discounts',
    tags: ['discounts'],
    summary: 'Create a discount',
    description:
      'Creates a single discount entity. The location of the newly created discount will be available in the successful response as a HttpHeaders.LOCATION header',
    successStatus: 201,
    successDescription: 'Discount created',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      amount: PriceSchema.exactOptional(),
      description: z.string().min(0).max(128).exactOptional(),
      externalReference: z.string().min(0).max(128).exactOptional(),
      imageLookupKeys: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(0).max(64).exactOptional(),
      percentage: z.number().min(0).max(100).exactOptional(),
      uuid: z.uuid(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidDiscountsDiscountUuid = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/discounts/{discountUuid}',
    tags: ['discounts'],
    summary: 'Retrieve a single discount',
    description:
      'Get the full discount with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full discount is returned: otherwise a 304 not modified will be returned with an empty body.',
    successDescription: 'Discount',
  })
  .input(z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }))
  .output(DiscountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationUuidDiscountsDiscountUuid = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationUuid}/discounts/{discountUuid}',
    tags: ['discounts'],
    summary: 'Update a single discount',
    description:
      'Updates a discount entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the discount is updated: otherwise a 412 precondition failed will be returned with an empty body.',
    successStatus: 204,
    successDescription: 'Discount updated',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      discountUuid: z.uuid(),
      amount: PriceSchema.exactOptional(),
      description: z.string().min(0).max(128).exactOptional(),
      externalReference: z.string().min(0).max(128).exactOptional(),
      imageLookupKeys: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      name: z.string().min(0).max(64).exactOptional(),
      percentage: z.number().min(0).max(100).exactOptional(),
      uuid: z.uuid(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationUuidDiscountsDiscountUuid = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationUuid}/discounts/{discountUuid}',
    tags: ['discounts'],
    summary: 'Delete a single discount ',
    successStatus: 204,
    successDescription: 'Discount deleted',
  })
  .input(z.object({ organizationUuid: z.uuid(), discountUuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidImages = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/images',
    tags: ['images'],
    summary: 'Retrieve all library item images',
    description:
      'Retrieves all library items images used by the organization, sorted by updated date',
    successDescription: 'List of all image urls',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(LibraryImagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidImportStatus = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/import/status',
    tags: ['import'],
    summary: 'Get status for latest import',
    successDescription: 'Import status',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(ImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidImportStatusImportUuid = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/import/status/{importUuid}',
    tags: ['import'],
    summary: 'Get status for an import',
    successDescription: 'Import status',
  })
  .input(z.object({ organizationUuid: z.uuid(), importUuid: z.uuid() }))
  .output(ImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationUuidImportV2 = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationUuid}/import/v2',
    tags: ['import'],
    summary: 'Import library items',
    successDescription: 'Import status',
  })
  .input(
    z.object({ organizationUuid: z.uuid(), products: z.array(FullProductUpdateRequestSchema) }),
  )
  .output(ImportResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidLibrary = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/library',
    tags: ['library'],
    summary: 'Retrieve the entire library',
    description:
      'Will return the entire library for the authenticated user. If size of the library exceeds server preferences (normally 500) or the value of the optional limit parameter, the result will be paginated. Paginated responses return a Link header, indicating the next URI to fetch. The resulting header value will look something like:\n\n<https://products.izettle.com/organizations/self/library?limit=X&offset=Y>; rel="next"\n\nwhere limit is number of items in response, and offset is the current position in pagination. The rel-part in the header is the links relation to the data previously recieved. The idea is that as long as this header is present there are still items remaining to be fetched. When either the header is not present or it\'s value doesn\'t contain any "next" value, all items have been sent to the client.\n\nNote: The client should NOT try to extract query parameters from the URI, but rather use it as-is for the next request. Also, clients should be perpared that one Link header might contain multiple other IRIs that are not "next" (there will never be more than one "next" though). See more at:\n\n    IETF: https://tools.ietf.org/html/rfc5988\n    GitHub: https://developer.github.com/guides/traversing-with-pagination/\n\nIf eventLogUuid is provided, the response will only include events affecting the library since that event. Such responses are normally quite small and would be a preferred method for most fat clients after retrieving the initial full library.\n',
    successDescription: 'List of library items',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      eventLogUuid: z.uuid().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(500),
        )
        .default(500)
        .exactOptional(),
      offset: z.string().exactOptional(),
      all: z.stringbool().exactOptional(),
    }),
  )
  .output(LibraryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidProducts = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/products',
    tags: ['products'],
    summary: 'Retrieve all products visible in POS',
    successDescription: 'A list of products',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(z.array(ProductResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationUuidProducts = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationUuid}/products',
    tags: ['products'],
    summary: 'Create a new product',
    successStatus: 201,
    successDescription:
      "Product created. It will include the Product in the response only if 'returnEntity' is true",
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      returnEntity: z.stringbool().default(false).exactOptional(),
      categories: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      category: CategoryDTOSchema.exactOptional(),
      createWithDefaultTax: z.boolean().exactOptional(),
      description: z.string().min(0).max(1024).exactOptional(),
      externalReference: z.string().min(0).max(128).exactOptional(),
      imageLookupKeys: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      metadata: MetadataDTOSchema.exactOptional(),
      name: z.string().min(1).max(256),
      online: OnlinePropertiesSchema.exactOptional(),
      presentation: PresentationDTOSchema.exactOptional(),
      taxCode: z.string().exactOptional(),
      taxExempt: z.boolean().exactOptional(),
      taxRates: z
        .array(z.uuid())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      unitName: z.string().min(0).max(32).exactOptional(),
      uuid: z.uuid(),
      variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
      variants: z.array(VariantDTOSchema).exactOptional(),
      vatPercentage: z.number().min(0).max(100).exactOptional(),
    }),
  )
  .output(ProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationUuidProducts = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationUuid}/products',
    tags: ['products'],
    summary: 'Delete a list of products',
    successStatus: 204,
    successDescription: 'Products deleted',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      uuid: z.preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.uuid()),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganizationsOrganizationUuidProductsOnlineSlug = os
  .route({
    method: 'POST',
    path: '/organizations/{organizationUuid}/products/online/slug',
    tags: ['products/online'],
    summary: 'Create a product identifier',
    description:
      'Creates a unique slug (identifier) for a product. The slug is used to create a product URL',
    successDescription: 'Product slug',
  })
  .input(z.object({ organizationUuid: z.uuid(), productName: z.string().min(1).max(256) }))
  .output(SlugResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidProductsOptions = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/products/options',
    tags: ['products'],
    summary: 'Retrieve an aggregate of active Options in the library',
    successDescription: 'List of Options',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(z.array(VariantOptionsResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidProductsV2 = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/products/v2',
    tags: ['products'],
    summary: 'Retrieve all products visible in POS – v2',
    successDescription: 'A list of products',
  })
  .input(z.object({ organizationUuid: z.uuid(), sort: z.stringbool().exactOptional() }))
  .output(z.array(ProductResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidProductsV2Count = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/products/v2/count',
    tags: ['products'],
    summary: 'Retrieve the count of existing products',
    successDescription: 'Count of existing products',
  })
  .input(z.object({ organizationUuid: z.uuid() }))
  .output(z.array(ProductCountResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganizationsOrganizationUuidProductsV2ProductUuid = os
  .route({
    method: 'PUT',
    path: '/organizations/{organizationUuid}/products/v2/{productUuid}',
    tags: ['products'],
    summary: 'Update a single product',
    description:
      'Updates a product entity using JSON merge patch (https://tools.ietf.org/html/rfc7386). This means that only included fields will be changed: null values removes the field on the target entity, and other values updates the field. Conditional updates are supported through the HttpHeaders.IF_MATCH header. If the conditional prerequisite is fullfilled, the product is updated: otherwise a 412 (precondition failed) will be returned with an empty body.',
    successStatus: 204,
    successDescription: 'Product updated',
  })
  .input(
    z.object({
      organizationUuid: z.uuid(),
      productUuid: z.uuid(),
      categories: z
        .array(z.string())
        .min(0)
        .max(1)
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      category: CategoryDTOSchema.exactOptional(),
      description: z.string().min(0).max(1024).exactOptional(),
      externalReference: z.string().exactOptional(),
      imageLookupKeys: z
        .array(z.string())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      metadata: MetadataDTOSchema.exactOptional(),
      name: z.string().min(1).max(256),
      online: OnlinePropertiesSchema.exactOptional(),
      presentation: PresentationDTOSchema.exactOptional(),
      taxCode: z.string().exactOptional(),
      taxExempt: z.boolean().exactOptional(),
      taxRates: z
        .array(z.uuid())
        .refine((val) => new Set(val).size === val.length)
        .exactOptional(),
      unitName: z.string().exactOptional(),
      uuid: z.uuid(),
      variantOptionDefinitions: VariantOptionDefinitionsSchema.exactOptional(),
      variants: z.array(VariantDTOSchema).exactOptional(),
      vatPercentage: z.number().min(0).max(100).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganizationsOrganizationUuidProductsProductUuid = os
  .route({
    method: 'GET',
    path: '/organizations/{organizationUuid}/products/{productUuid}',
    tags: ['products'],
    summary: 'Retrieve a single product',
    description:
      'Get the full product with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full product is returned, otherwise a 304 not modified will be returned with an empty body.',
    successDescription: 'Product',
  })
  .input(z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }))
  .output(ProductResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganizationsOrganizationUuidProductsProductUuid = os
  .route({
    method: 'DELETE',
    path: '/organizations/{organizationUuid}/products/{productUuid}',
    tags: ['products'],
    summary: 'Delete a single product',
    successStatus: 204,
    successDescription: 'Product deleted',
  })
  .input(z.object({ organizationUuid: z.uuid(), productUuid: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
