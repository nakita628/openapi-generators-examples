import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  CapacitySchema,
  CertificationSchema,
  CountSchema,
  DestinationStatusSchema,
  EmptySchema,
  FeatureDescriptionSchema,
  GrocerySchema,
  ImageSchema,
  IssueSchema,
  ListProductCertificationsResponseSchema,
  ListProductsResponseSchema,
  NutritionSchema,
  PriceSchema,
  ProductCertificationSchema,
  ProductDetailSchema,
  ProductSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['accounts'],
      description:
        'Gets a product certification by its name. This method can only be called by certification bodies.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(ProductCertificationSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['accounts'],
      description:
        'Deletes a product certification by its name. This method can only be called by certification bodies.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(EmptySchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['accounts'],
      description:
        'Updates (or creates if allow_missing = true) a product certification which links certifications with products. This method can only be called by certification bodies.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'updateMask?': type('string'),
        'brand?': type('string').describe(
          "Required. This is the product's brand name. The brand is used to help identify your product.",
        ),
        'certification?': type(CertificationSchema)
          .array()
          .describe('Required. A list of certifications to link to the described product.'),
        'countryCode?': type('string[]').describe(
          'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
        ),
        'destinationStatuses?': type(DestinationStatusSchema)
          .array()
          .describe('Output only. The statuses of the destinations.'),
        'issues?': type(IssueSchema)
          .array()
          .describe('Output only. A server-generated list of issues associated with the product.'),
        'mpn?': type('string[]').describe(
          'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
        ),
        'productCode?': type('string[]').describe('Optional. Another name for GTIN.'),
        'productType?': type('string[]').describe(
          'Optional. These are your own product categorization system in your product data.',
        ),
        'title?': type('string').describe(
          'Required. This is to clearly identify the product you are certifying.',
        ),
      }),
    )
    .output(ProductCertificationSchema),
  getV1ParentProductCertifications: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/productCertifications',
      tags: ['accounts'],
      description:
        'Lists product certifications from a specified certification body. This method can only be called by certification bodies.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListProductCertificationsResponseSchema),
  getV1ParentProducts: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/products',
      tags: ['accounts'],
      description: 'Lists all the products in a Manufacturer Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
        ),
        'pageSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'pageToken?': type('string'),
      }),
    )
    .output(ListProductsResponseSchema),
  getV1ParentProductsName: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/products/{name}',
      tags: ['accounts'],
      description:
        'Gets the product from a Manufacturer Center account, including product issues. A recently updated product takes around 15 minutes to process. Changes are only visible after it has been processed. While some issues may be available once the product has been processed, other issues may take days to appear.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'include?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'UNKNOWN' | 'ATTRIBUTES' | 'ISSUES' | 'DESTINATION_STATUSES'").array(),
        ),
      }),
    )
    .output(ProductSchema),
  putV1ParentProductsName: oc
    .route({
      method: 'PUT',
      path: '/v1/{parent}/products/{name}',
      tags: ['accounts'],
      description:
        'Inserts or updates the attributes of the product in a Manufacturer Center account. Creates a product with the provided attributes. If the product already exists, then all attributes are replaced with the new ones. The checks at upload time are minimal. All required attributes need to be present for a product to be valid. Issues may show up later after the API has accepted a new upload for a product and it is possible to overwrite an existing valid product with an invalid product. To detect this, you should retrieve the product and check it for issues once the new version is available. Uploaded attributes first need to be processed before they can be retrieved. Until then, new products will be unavailable, and retrieval of previously uploaded products will return the original state of the product.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
        'additionalImageLink?': type(ImageSchema)
          .array()
          .describe(
            'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
          ),
        'ageGroup?': type('string').describe(
          'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
        ),
        'brand?': type('string').describe(
          'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
        ),
        'capacity?': CapacitySchema,
        'color?': type('string').describe(
          'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
        ),
        'count?': CountSchema,
        'description?': type('string').describe(
          'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
        ),
        'disclosureDate?': type('string').describe(
          'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
        ),
        'excludedDestination?': type('string[]').describe(
          'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
        'featureDescription?': type(FeatureDescriptionSchema)
          .array()
          .describe(
            'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
          ),
        'flavor?': type('string').describe(
          'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
        ),
        'format?': type('string').describe(
          'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
        ),
        'gender?': type('string').describe(
          'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
        ),
        'grocery?': GrocerySchema,
        'gtin?': type('string[]').describe(
          'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
        ),
        'imageLink?': ImageSchema,
        'includedDestination?': type('string[]').describe(
          'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
        ),
        'itemGroupId?': type('string').describe(
          'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
        ),
        'material?': type('string').describe(
          'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
        ),
        'mpn?': type('string').describe(
          'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
        ),
        'nutrition?': NutritionSchema,
        'pattern?': type('string').describe(
          'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
        ),
        'productDetail?': type(ProductDetailSchema)
          .array()
          .describe(
            'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
          ),
        'productHighlight?': type('string[]').describe(
          'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
        ),
        'productLine?': type('string').describe(
          'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
        ),
        'productName?': type('string').describe(
          'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
        ),
        'productPageUrl?': type('string').describe(
          'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
        ),
        'productType?': type('string[]').describe(
          'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
        ),
        'releaseDate?': type('string').describe(
          'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
        ),
        'richProductContent?': type('string[]').describe(
          'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
        ),
        'scent?': type('string').describe(
          'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
        ),
        'size?': type('string').describe(
          'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
        ),
        'sizeSystem?': type('string').describe(
          'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
        ),
        'sizeType?': type('string[]').describe(
          'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
        ),
        'suggestedRetailPrice?': PriceSchema,
        'targetClientId?': type('string').describe(
          'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
        ),
        'theme?': type('string').describe(
          'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
        ),
        'title?': type('string').describe(
          'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
        ),
        'videoLink?': type('string[]').describe(
          'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
        ),
      }),
    )
    .output(EmptySchema),
  deleteV1ParentProductsName: oc
    .route({
      method: 'DELETE',
      path: '/v1/{parent}/products/{name}',
      tags: ['accounts'],
      description: 'Deletes the product from a Manufacturer Center account.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        parent: type('string'),
        name: type('string'),
        '$.xgafv?': type("'1' | '2'"),
        'access_token?': type('string'),
        'alt?': type("'json' | 'media' | 'proto'"),
        'callback?': type('string'),
        'fields?': type('string'),
        'key?': type('string'),
        'oauth_token?': type('string'),
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': type('string'),
        'upload_protocol?': type('string'),
        'uploadType?': type('string'),
      }),
    )
    .output(EmptySchema),
}
