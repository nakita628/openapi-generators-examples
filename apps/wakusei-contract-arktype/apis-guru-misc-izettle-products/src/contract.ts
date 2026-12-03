import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
  TaxRateProductCountResponseSchema,
  TaxRateSchema,
  TaxRatesCreateRequestSchema,
  TaxRatesResponseSchema,
  TaxSettingsResponseSchema,
  TaxSettingsUpdateRequestSchema,
  VariantDTOSchema,
  VariantOptionDefinitionsSchema,
  VariantOptionsResponseSchema,
} from './components'

export const contract = {
  getOrganizationsOrganizationUuidCategoriesV2: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/categories/v2',
      tags: ['categories'],
      summary: 'Retrieve all categories',
      successDescription: 'List of all categories',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(CategoryResponseSchema),
  postOrganizationsOrganizationUuidCategoriesV2: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationUuid}/categories/v2',
      tags: ['categories'],
      summary: 'Create a new category',
      successStatus: 201,
      successDescription: 'Category created',
    })
    .input(
      type({ organizationUuid: type('string.uuid'), categories: type(CategoryDTOSchema).array() }),
    ),
  deleteOrganizationsOrganizationUuidCategoriesV2CategoryUuid: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationUuid}/categories/v2/{categoryUuid}',
      tags: ['categories'],
      summary: 'Delete a category',
      successStatus: 204,
      successDescription: 'Category deleted',
    })
    .input(type({ organizationUuid: type('string.uuid'), categoryUuid: type('string.uuid') })),
  patchOrganizationsOrganizationUuidCategoriesV2CategoryUuid: oc
    .route({
      method: 'PATCH',
      path: '/organizations/{organizationUuid}/categories/v2/{categoryUuid}',
      tags: ['categories'],
      summary: 'Rename a category',
      successStatus: 204,
      successDescription: 'Category renamed',
    })
    .input(
      type({
        organizationUuid: type('string.uuid'),
        categoryUuid: type('string.uuid'),
        name: type('string')
          .and(/\S|\S.*\S/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
  getOrganizationsOrganizationUuidDiscounts: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/discounts',
      tags: ['discounts'],
      summary: 'Retrieve all discounts',
      successDescription: 'List of all discounts',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(type(DiscountResponseSchema).array()),
  postOrganizationsOrganizationUuidDiscounts: oc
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
      type({
        organizationUuid: type('string.uuid'),
        'amount?': PriceSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'externalReference?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'imageLookupKeys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'percentage?': type('number >= 0 & number <= 100'),
        uuid: type('string.uuid'),
      }),
    ),
  getOrganizationsOrganizationUuidDiscountsDiscountUuid: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/discounts/{discountUuid}',
      tags: ['discounts'],
      summary: 'Retrieve a single discount',
      description:
        'Get the full discount with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full discount is returned: otherwise a 304 not modified will be returned with an empty body.',
      successDescription: 'Discount',
    })
    .input(type({ organizationUuid: type('string.uuid'), discountUuid: type('string.uuid') }))
    .output(DiscountResponseSchema),
  putOrganizationsOrganizationUuidDiscountsDiscountUuid: oc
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
      type({
        organizationUuid: type('string.uuid'),
        discountUuid: type('string.uuid'),
        'amount?': PriceSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'externalReference?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'imageLookupKeys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'percentage?': type('number >= 0 & number <= 100'),
        uuid: type('string.uuid'),
      }),
    ),
  deleteOrganizationsOrganizationUuidDiscountsDiscountUuid: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationUuid}/discounts/{discountUuid}',
      tags: ['discounts'],
      summary: 'Delete a single discount ',
      successStatus: 204,
      successDescription: 'Discount deleted',
    })
    .input(type({ organizationUuid: type('string.uuid'), discountUuid: type('string.uuid') })),
  getOrganizationsOrganizationUuidImages: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/images',
      tags: ['images'],
      summary: 'Retrieve all library item images',
      description:
        'Retrieves all library items images used by the organization, sorted by updated date',
      successDescription: 'List of all image urls',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(LibraryImagesResponseSchema),
  getOrganizationsOrganizationUuidImportStatus: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/import/status',
      tags: ['import'],
      summary: 'Get status for latest import',
      successDescription: 'Import status',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(ImportResponseSchema),
  getOrganizationsOrganizationUuidImportStatusImportUuid: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/import/status/{importUuid}',
      tags: ['import'],
      summary: 'Get status for an import',
      successDescription: 'Import status',
    })
    .input(type({ organizationUuid: type('string.uuid'), importUuid: type('string.uuid') }))
    .output(ImportResponseSchema),
  postOrganizationsOrganizationUuidImportV2: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationUuid}/import/v2',
      tags: ['import'],
      summary: 'Import library items',
      successDescription: 'Import status',
    })
    .input(
      type({
        organizationUuid: type('string.uuid'),
        products: type(FullProductUpdateRequestSchema).array(),
      }),
    )
    .output(ImportResponseSchema),
  getOrganizationsOrganizationUuidLibrary: oc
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
      type({
        organizationUuid: type('string.uuid'),
        'eventLogUuid?': type('string.uuid'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 500',
          ),
        'offset?': type('string'),
        'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(LibraryResponseSchema),
  getOrganizationsOrganizationUuidProducts: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products',
      tags: ['products'],
      summary: 'Retrieve all products visible in POS',
      successDescription: 'A list of products',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(type(ProductResponseSchema).array()),
  postOrganizationsOrganizationUuidProducts: oc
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
      type({
        organizationUuid: type('string.uuid'),
        'returnEntity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'categories?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'category?': CategoryDTOSchema,
        'createWithDefaultTax?': type('boolean'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'externalReference?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        'imageLookupKeys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'metadata?': MetadataDTOSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'online?': OnlinePropertiesSchema,
        'presentation?': PresentationDTOSchema,
        'taxCode?': type('string'),
        'taxExempt?': type('boolean'),
        'taxRates?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unitName?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
        uuid: type('string.uuid'),
        'variantOptionDefinitions?': VariantOptionDefinitionsSchema,
        'variants?': type(VariantDTOSchema).array(),
        'vatPercentage?': type('number >= 0 & number <= 100'),
      }),
    )
    .output(ProductResponseSchema),
  deleteOrganizationsOrganizationUuidProducts: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationUuid}/products',
      tags: ['products'],
      summary: 'Delete a list of products',
      successStatus: 204,
      successDescription: 'Products deleted',
    })
    .input(
      type({
        organizationUuid: type('string.uuid'),
        uuid: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
      }),
    ),
  postOrganizationsOrganizationUuidProductsOnlineSlug: oc
    .route({
      method: 'POST',
      path: '/organizations/{organizationUuid}/products/online/slug',
      tags: ['products/online'],
      summary: 'Create a product identifier',
      description:
        'Creates a unique slug (identifier) for a product. The slug is used to create a product URL',
      successDescription: 'Product slug',
    })
    .input(
      type({
        organizationUuid: type('string.uuid'),
        productName: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      }),
    )
    .output(SlugResponseSchema),
  getOrganizationsOrganizationUuidProductsOptions: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/options',
      tags: ['products'],
      summary: 'Retrieve an aggregate of active Options in the library',
      successDescription: 'List of Options',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(type(VariantOptionsResponseSchema).array()),
  getOrganizationsOrganizationUuidProductsV2: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/v2',
      tags: ['products'],
      summary: 'Retrieve all products visible in POS – v2',
      successDescription: 'A list of products',
    })
    .input(
      type({
        organizationUuid: type('string.uuid'),
        'sort?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type(ProductResponseSchema).array()),
  getOrganizationsOrganizationUuidProductsV2Count: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/v2/count',
      tags: ['products'],
      summary: 'Retrieve the count of existing products',
      successDescription: 'Count of existing products',
    })
    .input(type({ organizationUuid: type('string.uuid') }))
    .output(type(ProductCountResponseSchema).array()),
  putOrganizationsOrganizationUuidProductsV2ProductUuid: oc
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
      type({
        organizationUuid: type('string.uuid'),
        productUuid: type('string.uuid'),
        'categories?': type('string[]')
          .and(type('0 <= unknown[] <= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        'category?': CategoryDTOSchema,
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'externalReference?': type('string'),
        'imageLookupKeys?': type('string[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'metadata?': MetadataDTOSchema,
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'online?': OnlinePropertiesSchema,
        'presentation?': PresentationDTOSchema,
        'taxCode?': type('string'),
        'taxExempt?': type('boolean'),
        'taxRates?': type('string.uuid[]').narrow(
          (data: unknown[], ctx) => new Set(data).size === data.length,
        ),
        'unitName?': type('string'),
        uuid: type('string.uuid'),
        'variantOptionDefinitions?': VariantOptionDefinitionsSchema,
        'variants?': type(VariantDTOSchema).array(),
        'vatPercentage?': type('number >= 0 & number <= 100'),
      }),
    ),
  getOrganizationsOrganizationUuidProductsProductUuid: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/{productUuid}',
      tags: ['products'],
      summary: 'Retrieve a single product',
      description:
        'Get the full product with the provided UUID. The method supports conditional GET through providing a HttpHeaders.IF_NONE_MATCH header. If the conditional prerequisite is fullfilled, the full product is returned, otherwise a 304 not modified will be returned with an empty body.',
      successDescription: 'Product',
    })
    .input(type({ organizationUuid: type('string.uuid'), productUuid: type('string.uuid') }))
    .output(ProductResponseSchema),
  deleteOrganizationsOrganizationUuidProductsProductUuid: oc
    .route({
      method: 'DELETE',
      path: '/organizations/{organizationUuid}/products/{productUuid}',
      tags: ['products'],
      summary: 'Delete a single product',
      successStatus: 204,
      successDescription: 'Product deleted',
    })
    .input(type({ organizationUuid: type('string.uuid'), productUuid: type('string.uuid') })),
  getV1Taxes: oc
    .route({
      method: 'GET',
      path: '/v1/taxes',
      tags: ['taxes'],
      summary: 'Get all available tax rates',
      successDescription: 'List of tax rates',
    })
    .output(type(TaxRatesResponseSchema).array()),
  postV1Taxes: oc
    .route({
      method: 'POST',
      path: '/v1/taxes',
      tags: ['taxes'],
      summary: 'Create new tax rates',
      successStatus: 201,
      successDescription: 'Tax rates created',
    })
    .input(TaxRatesCreateRequestSchema)
    .output(TaxRatesResponseSchema),
  getV1TaxesCount: oc
    .route({
      method: 'GET',
      path: '/v1/taxes/count',
      tags: ['taxes'],
      summary: 'Get all tax rates and a count of products associated with each',
      successDescription: 'Count of products for each tax rate',
    })
    .output(TaxRateProductCountResponseSchema),
  getV1TaxesSettings: oc
    .route({
      method: 'GET',
      path: '/v1/taxes/settings',
      tags: ['taxes'],
      summary: 'Get the organization tax settings ',
      successDescription: 'Tax settings',
    })
    .output(TaxSettingsResponseSchema),
  putV1TaxesSettings: oc
    .route({
      method: 'PUT',
      path: '/v1/taxes/settings',
      tags: ['taxes'],
      summary: 'Update the organization tax settings',
      successDescription: 'Updated tax settings',
    })
    .input(TaxSettingsUpdateRequestSchema)
    .output(TaxSettingsResponseSchema),
  getV1TaxesTaxRateUuid: oc
    .route({
      method: 'GET',
      path: '/v1/taxes/{taxRateUuid}',
      tags: ['taxes'],
      summary: 'Get a single tax rate',
      successDescription: 'Single tax rate',
    })
    .input(type({ taxRateUuid: type('string.uuid') }))
    .output(TaxRateSchema),
  putV1TaxesTaxRateUuid: oc
    .route({
      method: 'PUT',
      path: '/v1/taxes/{taxRateUuid}',
      tags: ['taxes'],
      summary: 'Update a single tax rate',
      successDescription: 'Updated tax rate',
    })
    .input(
      type({
        taxRateUuid: type('string.uuid'),
        'default?': type('boolean'),
        'label?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
        'percentage?': type('number <= 100'),
      }),
    )
    .output(TaxRateSchema),
  deleteV1TaxesTaxRateUuid: oc
    .route({
      method: 'DELETE',
      path: '/v1/taxes/{taxRateUuid}',
      tags: ['taxes'],
      summary: 'Delete a single tax rate',
      successStatus: 204,
      successDescription: 'Tax rate deleted',
    })
    .input(type({ taxRateUuid: type('string.uuid') })),
}
