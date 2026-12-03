import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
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
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        updateMask: z.string().exactOptional(),
        brand: z
          .string()
          .meta({
            description:
              "Required. This is the product's brand name. The brand is used to help identify your product.",
          })
          .exactOptional(),
        certification: z
          .array(CertificationSchema)
          .meta({
            description: 'Required. A list of certifications to link to the described product.',
          })
          .exactOptional(),
        countryCode: z
          .array(z.string())
          .meta({ description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).' })
          .exactOptional(),
        destinationStatuses: z
          .array(DestinationStatusSchema)
          .meta({ description: 'Output only. The statuses of the destinations.', readOnly: true })
          .exactOptional(),
        issues: z
          .array(IssueSchema)
          .meta({
            description:
              'Output only. A server-generated list of issues associated with the product.',
            readOnly: true,
          })
          .exactOptional(),
        mpn: z
          .array(z.string())
          .meta({
            description:
              'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
          })
          .exactOptional(),
        productCode: z
          .array(z.string())
          .meta({ description: 'Optional. Another name for GTIN.' })
          .exactOptional(),
        productType: z
          .array(z.string())
          .meta({
            description:
              'Optional. These are your own product categorization system in your product data.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description: 'Required. This is to clearly identify the product you are certifying.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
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
      z.object({
        parent: z.string(),
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES'])),
          )
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        additionalImageLink: z
          .array(ImageSchema)
          .meta({
            description:
              'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
          })
          .exactOptional(),
        ageGroup: z
          .string()
          .meta({
            description:
              'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
          })
          .exactOptional(),
        brand: z
          .string()
          .meta({
            description:
              'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
          })
          .exactOptional(),
        capacity: CapacitySchema.exactOptional(),
        color: z
          .string()
          .meta({
            description:
              'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
          })
          .exactOptional(),
        count: CountSchema.exactOptional(),
        description: z
          .string()
          .meta({
            description:
              'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
          })
          .exactOptional(),
        disclosureDate: z
          .string()
          .meta({
            description:
              'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
          })
          .exactOptional(),
        excludedDestination: z
          .array(z.string())
          .meta({
            description:
              'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
          })
          .exactOptional(),
        featureDescription: z
          .array(FeatureDescriptionSchema)
          .meta({
            description:
              'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
          })
          .exactOptional(),
        flavor: z
          .string()
          .meta({
            description:
              'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
          })
          .exactOptional(),
        gender: z
          .string()
          .meta({
            description:
              'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
          })
          .exactOptional(),
        grocery: GrocerySchema.exactOptional(),
        gtin: z
          .array(z.string())
          .meta({
            description:
              'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
          })
          .exactOptional(),
        imageLink: ImageSchema.exactOptional(),
        includedDestination: z
          .array(z.string())
          .meta({
            description:
              'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
          })
          .exactOptional(),
        itemGroupId: z
          .string()
          .meta({
            description:
              'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
          })
          .exactOptional(),
        material: z
          .string()
          .meta({
            description:
              'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
          })
          .exactOptional(),
        mpn: z
          .string()
          .meta({
            description:
              'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
          })
          .exactOptional(),
        nutrition: NutritionSchema.exactOptional(),
        pattern: z
          .string()
          .meta({
            description:
              'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
          })
          .exactOptional(),
        productDetail: z
          .array(ProductDetailSchema)
          .meta({
            description:
              'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
          })
          .exactOptional(),
        productHighlight: z
          .array(z.string())
          .meta({
            description:
              'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
          })
          .exactOptional(),
        productLine: z
          .string()
          .meta({
            description:
              'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
          })
          .exactOptional(),
        productName: z
          .string()
          .meta({
            description:
              'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
          })
          .exactOptional(),
        productPageUrl: z
          .string()
          .meta({
            description:
              'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
          })
          .exactOptional(),
        productType: z
          .array(z.string())
          .meta({
            description:
              'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
          })
          .exactOptional(),
        releaseDate: z
          .string()
          .meta({
            description:
              'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
          })
          .exactOptional(),
        richProductContent: z
          .array(z.string())
          .meta({
            description:
              'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
          })
          .exactOptional(),
        scent: z
          .string()
          .meta({
            description:
              'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
          })
          .exactOptional(),
        size: z
          .string()
          .meta({
            description:
              'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
          })
          .exactOptional(),
        sizeSystem: z
          .string()
          .meta({
            description:
              'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
          })
          .exactOptional(),
        sizeType: z
          .array(z.string())
          .meta({
            description:
              'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
          })
          .exactOptional(),
        suggestedRetailPrice: PriceSchema.exactOptional(),
        targetClientId: z
          .string()
          .meta({
            description:
              'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
          })
          .exactOptional(),
        theme: z
          .string()
          .meta({
            description:
              'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
          })
          .exactOptional(),
        title: z
          .string()
          .meta({
            description:
              'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
          })
          .exactOptional(),
        videoLink: z
          .array(z.string())
          .meta({
            description:
              'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
          })
          .exactOptional(),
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
      z.object({
        parent: z.string(),
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(EmptySchema),
}
