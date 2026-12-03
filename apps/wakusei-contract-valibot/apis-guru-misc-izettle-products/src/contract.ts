import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        categories: v.array(CategoryDTOSchema),
      }),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        categoryUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        categoryUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        name: v.pipe(v.string(), v.regex(/\S|\S.*\S/), v.minCodePoints(1), v.maxCodePoints(100)),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(DiscountResponseSchema)),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.optional(PriceSchema),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        externalReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        imageLookupKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))),
        percentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        discountUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        discountUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        amount: v.optional(PriceSchema),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        externalReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        imageLookupKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64))),
        percentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        discountUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(LibraryImagesResponseSchema),
  getOrganizationsOrganizationUuidImportStatus: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/import/status',
      tags: ['import'],
      summary: 'Get status for latest import',
      successDescription: 'Import status',
    })
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(ImportResponseSchema),
  getOrganizationsOrganizationUuidImportStatusImportUuid: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/import/status/{importUuid}',
      tags: ['import'],
      summary: 'Get status for an import',
      successDescription: 'Import status',
    })
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        importUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        products: v.array(FullProductUpdateRequestSchema),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        eventLogUuid: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
                v.minValue(1),
                v.maxValue(500),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        offset: v.optional(v.string()),
        all: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(ProductResponseSchema)),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        returnEntity: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        category: v.optional(CategoryDTOSchema),
        createWithDefaultTax: v.optional(v.boolean()),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
        externalReference: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(128))),
        imageLookupKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        metadata: v.optional(MetadataDTOSchema),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        online: v.optional(OnlinePropertiesSchema),
        presentation: v.optional(PresentationDTOSchema),
        taxCode: v.optional(v.string()),
        taxExempt: v.optional(v.boolean()),
        taxRates: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        unitName: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(32))),
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        variantOptionDefinitions: v.optional(VariantOptionDefinitionsSchema),
        variants: v.optional(v.array(VariantDTOSchema)),
        vatPercentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        uuid: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        productName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(VariantOptionsResponseSchema)),
  getOrganizationsOrganizationUuidProductsV2: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/v2',
      tags: ['products'],
      summary: 'Retrieve all products visible in POS – v2',
      successDescription: 'A list of products',
    })
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    )
    .output(v.array(ProductResponseSchema)),
  getOrganizationsOrganizationUuidProductsV2Count: oc
    .route({
      method: 'GET',
      path: '/organizations/{organizationUuid}/products/v2/count',
      tags: ['products'],
      summary: 'Retrieve the count of existing products',
      successDescription: 'Count of existing products',
    })
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(ProductCountResponseSchema)),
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
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        productUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        categories: v.optional(
          v.pipe(
            v.array(v.string()),
            v.minLength(0),
            v.maxLength(1),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        category: v.optional(CategoryDTOSchema),
        description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
        externalReference: v.optional(v.string()),
        imageLookupKeys: v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        metadata: v.optional(MetadataDTOSchema),
        name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        online: v.optional(OnlinePropertiesSchema),
        presentation: v.optional(PresentationDTOSchema),
        taxCode: v.optional(v.string()),
        taxExempt: v.optional(v.boolean()),
        taxRates: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        unitName: v.optional(v.string()),
        uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        variantOptionDefinitions: v.optional(VariantOptionDefinitionsSchema),
        variants: v.optional(v.array(VariantDTOSchema)),
        vatPercentage: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(100))),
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        productUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
    .input(
      v.object({
        organizationUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        productUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
  getV1Taxes: oc
    .route({
      method: 'GET',
      path: '/v1/taxes',
      tags: ['taxes'],
      summary: 'Get all available tax rates',
      successDescription: 'List of tax rates',
    })
    .output(v.array(TaxRatesResponseSchema)),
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
    .input(
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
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
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        default: v.optional(v.boolean()),
        label: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512))),
        percentage: v.optional(v.pipe(v.number(), v.maxValue(100))),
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
    .input(
      v.object({
        taxRateUuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
}
