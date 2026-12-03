import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(ProductCertificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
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
    .output(ProductCertificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductCertifications: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListProductCertificationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProducts: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        include: z
          .array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']))
          .exactOptional(),
        pageSize: z.int().exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListProductsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        name: z.string(),
        include: z
          .array(z.enum(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']))
          .exactOptional(),
      }),
    )
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ParentProductsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        name: z.string(),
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
        capacity: CapacitySchema.meta({
          description:
            'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
        }).exactOptional(),
        color: z
          .string()
          .meta({
            description:
              'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
          })
          .exactOptional(),
        count: CountSchema.meta({
          description:
            'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
        }).exactOptional(),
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
        grocery: GrocerySchema.meta({
          description:
            'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
        }).exactOptional(),
        gtin: z
          .array(z.string())
          .meta({
            description:
              'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
          })
          .exactOptional(),
        imageLink: ImageSchema.meta({
          description:
            'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
        }).exactOptional(),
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
        nutrition: NutritionSchema.meta({
          description:
            'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
        }).exactOptional(),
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
        suggestedRetailPrice: PriceSchema.meta({
          description:
            'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
        }).exactOptional(),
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
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ParentProductsName: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        parent: z.string(),
        name: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
