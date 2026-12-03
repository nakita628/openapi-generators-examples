import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductCertificationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          brand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. This is the product's brand name. The brand is used to help identify your product.",
            }),
          ),
          certification: Schema.optionalKey(
            Schema.Array(CertificationSchema).annotate({
              description: 'Required. A list of certifications to link to the described product.',
            }),
          ),
          countryCode: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional. A 2-letter country code (ISO 3166-1 Alpha 2).',
            }),
          ),
          destinationStatuses: Schema.optionalKey(
            Schema.Array(DestinationStatusSchema).annotate({
              description: 'Output only. The statuses of the destinations.',
              readOnly: true,
            }),
          ),
          issues: Schema.optionalKey(
            Schema.Array(IssueSchema).annotate({
              description:
                'Output only. A server-generated list of issues associated with the product.',
              readOnly: true,
            }),
          ),
          mpn: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional. These are the Manufacturer Part Numbers (MPN). MPNs are used to uniquely identify a specific product among all products from the same manufacturer',
            }),
          ),
          productCode: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Optional. Another name for GTIN.',
            }),
          ),
          productType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Optional. These are your own product categorization system in your product data.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Required. This is to clearly identify the product you are certifying.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductCertificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductCertifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProductCertificationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']),
            ),
          ),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListProductsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ParentProductsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          name: Schema.String,
          include: Schema.optionalKey(
            Schema.Array(
              Schema.Literals(['UNKNOWN', 'ATTRIBUTES', 'ISSUES', 'DESTINATION_STATUSES']),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1ParentProductsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          name: Schema.String,
          additionalImageLink: Schema.optionalKey(
            Schema.Array(ImageSchema).annotate({
              description:
                'The additional images of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#addlimage.',
            }),
          ),
          ageGroup: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The target age group of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#agegroup.',
            }),
          ),
          brand: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The brand name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#brand.',
            }),
          ),
          capacity: Schema.optionalKey(
            CapacitySchema.annotate({
              description:
                'The capacity of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#capacity.',
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The color of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#color.',
            }),
          ),
          count: Schema.optionalKey(
            CountSchema.annotate({
              description:
                'The count of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#count.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#description.',
            }),
          ),
          disclosureDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The disclosure date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#disclosure.',
            }),
          ),
          excludedDestination: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of excluded destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
            }),
          ),
          featureDescription: Schema.optionalKey(
            Schema.Array(FeatureDescriptionSchema).annotate({
              description:
                'The rich format description of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#featuredesc.',
            }),
          ),
          flavor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The flavor of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#flavor.',
            }),
          ),
          format: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The format of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#format.',
            }),
          ),
          gender: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The target gender of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gender.',
            }),
          ),
          grocery: Schema.optionalKey(
            GrocerySchema.annotate({
              description:
                'Grocery Attributes. See more at https://support.google.com/manufacturers/answer/12098458#grocery.',
            }),
          ),
          gtin: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The Global Trade Item Number (GTIN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#gtin.',
            }),
          ),
          imageLink: Schema.optionalKey(
            ImageSchema.annotate({
              description:
                'The image of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#image.',
            }),
          ),
          includedDestination: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'A list of included destinations such as "ClientExport", "ClientShoppingCatalog" or "PartnerShoppingCatalog". For more information, see https://support.google.com/manufacturers/answer/7443550',
            }),
          ),
          itemGroupId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The item group id of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#itemgroupid.',
            }),
          ),
          material: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The material of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#material.',
            }),
          ),
          mpn: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The Manufacturer Part Number (MPN) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#mpn.',
            }),
          ),
          nutrition: Schema.optionalKey(
            NutritionSchema.annotate({
              description:
                'Nutrition Attributes. See more at https://support.google.com/manufacturers/answer/12098458#food-servings.',
            }),
          ),
          pattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The pattern of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#pattern.',
            }),
          ),
          productDetail: Schema.optionalKey(
            Schema.Array(ProductDetailSchema).annotate({
              description:
                'The details of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productdetail.',
            }),
          ),
          productHighlight: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The product highlights. For more information, see https://support.google.com/manufacturers/answer/10066942',
            }),
          ),
          productLine: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The name of the group of products related to the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productline.',
            }),
          ),
          productName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The canonical name of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productname.',
            }),
          ),
          productPageUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL of the detail page of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#productpage.',
            }),
          ),
          productType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The type or category of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#producttype.',
            }),
          ),
          releaseDate: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The release date of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#release.',
            }),
          ),
          richProductContent: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Rich product content. For more information, see https://support.google.com/manufacturers/answer/9389865',
            }),
          ),
          scent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The scent of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#scent.',
            }),
          ),
          size: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The size of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#size.',
            }),
          ),
          sizeSystem: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The size system of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizesystem.',
            }),
          ),
          sizeType: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The size type of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#sizetype.',
            }),
          ),
          suggestedRetailPrice: Schema.optionalKey(
            PriceSchema.annotate({
              description:
                'The suggested retail price (MSRP) of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#price.',
            }),
          ),
          targetClientId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The target client id. Should only be used in the accounts of the data partners. For more information, see https://support.google.com/manufacturers/answer/10857344',
            }),
          ),
          theme: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The theme of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#theme.',
            }),
          ),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The title of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#title.',
            }),
          ),
          videoLink: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'The videos of the product. For more information, see https://support.google.com/manufacturers/answer/6124116#video.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ParentProductsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          name: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
