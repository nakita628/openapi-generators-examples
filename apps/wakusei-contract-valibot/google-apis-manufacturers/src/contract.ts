import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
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
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        brand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Required. This is the product's brand name. The brand is used to help identify your product.",
            ),
          ),
        ),
        certification: v.optional(
          v.pipe(
            v.array(CertificationSchema),
            v.description('Required. A list of certifications to link to the described product.'),
          ),
        ),
        countryCode: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Optional. A 2-letter country code (ISO 3166-1 Alpha 2).'),
          ),
        ),
        destinationStatuses: v.optional(
          v.pipe(
            v.array(DestinationStatusSchema),
            v.description('Output only. The statuses of the destinations.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        issues: v.optional(
          v.pipe(
            v.array(IssueSchema),
            v.description(
              'Output only. A server-generated list of issues associated with the product.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mpn: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
            ),
          ),
        ),
        productCode: v.optional(
          v.pipe(v.array(v.string()), v.description('Optional. Another name for GTIN.')),
        ),
        productType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Optional. These are your own product categorization system in your product data.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('Required. This is to clearly identify the product you are certifying.'),
          ),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
          ),
        ),
        pageSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        pageToken: v.optional(v.string()),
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
      v.object({
        parent: v.string(),
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
          ),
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
      v.object({
        parent: v.string(),
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        additionalImageLink: v.optional(
          v.pipe(
            v.array(ImageSchema),
            v.description(
              'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
            ),
          ),
        ),
        ageGroup: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
            ),
          ),
        ),
        brand: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
            ),
          ),
        ),
        capacity: v.optional(CapacitySchema),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
            ),
          ),
        ),
        count: v.optional(CountSchema),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
            ),
          ),
        ),
        disclosureDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
            ),
          ),
        ),
        excludedDestination: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
            ),
          ),
        ),
        featureDescription: v.optional(
          v.pipe(
            v.array(FeatureDescriptionSchema),
            v.description(
              'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
            ),
          ),
        ),
        flavor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
            ),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
            ),
          ),
        ),
        grocery: v.optional(GrocerySchema),
        gtin: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
            ),
          ),
        ),
        imageLink: v.optional(ImageSchema),
        includedDestination: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
            ),
          ),
        ),
        itemGroupId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
            ),
          ),
        ),
        material: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
            ),
          ),
        ),
        mpn: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
            ),
          ),
        ),
        nutrition: v.optional(NutritionSchema),
        pattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
            ),
          ),
        ),
        productDetail: v.optional(
          v.pipe(
            v.array(ProductDetailSchema),
            v.description(
              'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
            ),
          ),
        ),
        productHighlight: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
            ),
          ),
        ),
        productLine: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
            ),
          ),
        ),
        productName: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
            ),
          ),
        ),
        productPageUrl: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
            ),
          ),
        ),
        productType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
            ),
          ),
        ),
        releaseDate: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
            ),
          ),
        ),
        richProductContent: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
            ),
          ),
        ),
        scent: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
            ),
          ),
        ),
        size: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
            ),
          ),
        ),
        sizeSystem: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
            ),
          ),
        ),
        sizeType: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
            ),
          ),
        ),
        suggestedRetailPrice: v.optional(PriceSchema),
        targetClientId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
            ),
          ),
        ),
        theme: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
            ),
          ),
        ),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
            ),
          ),
        ),
        videoLink: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
            ),
          ),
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
      v.object({
        parent: v.string(),
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
      }),
    )
    .output(EmptySchema),
}
