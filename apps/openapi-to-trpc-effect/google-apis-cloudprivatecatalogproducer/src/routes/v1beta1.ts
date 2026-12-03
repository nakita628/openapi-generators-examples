import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema,
  GoogleIamV1PolicySchema,
} from '../components'

const t = initTRPC.create()

export const v1beta1Router = t.router({
  getV1beta1Catalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
          parent: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1Catalogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the catalog was created.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-supplied description of the catalog. Maximum of 512\ncharacters.',
            }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Required. The user-supplied descriptive name of the catalog as it appears\nin UIs. Maximum 256 characters in length.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The resource name of the catalog, in the format\n`catalogs/{catalog_id}'.\n\nA unique identifier for the catalog, which is generated\nby catalog service.",
            }),
          ),
          parent: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The parent resource name of the catalog, which can't be changed\nafter a catalog is created. It can only be an organization. Values are of\nthe form `//cloudresourcemanager.googleapis.com/organizations/<id>`.\nMaximum 256 characters in length.",
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the catalog was last updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Operations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
          force: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1beta1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          asset: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Output only. The asset which has been validated and is ready to be\nprovisioned. See Version.original_asset for the schema.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the version was created.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-supplied description of the version. Maximum of 256 characters.',
            }),
          ),
          originalAsset: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'The user-supplied asset payload. The maximum size of the payload is 2MB.\nThe JSON schema of the payload is defined as:\n\n```\ntype: object\nproperties:\n  mainTemplate:\n    type: string\n    description: The file name of the main template and name prefix of\n    schema file. The content of the main template should be set in the\n    imports list. The schema file name is expected to be\n    <mainTemplate>.schema in the imports list. required: true\n  imports:\n    type: array\n    description: Import template and schema file contents. Required to have\n    both <mainTemplate> and <mainTemplate>.schema files. required: true\n    minItems: 2\n    items:\n      type: object\n      properties:\n        name:\n          type: string\n        content:\n          type: string\n```',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the version was last updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameCopy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
          destinationProductName: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The resource name of the destination product that is copied to.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1NameUndelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          name: Schema.String,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          association: Schema.optionalKey(
            GoogleCloudPrivatecatalogproducerV1beta1AssociationSchema.annotate({
              description:
                'The user-supplied `Association` that is going to be created.\n\nIf the `resource` field is set, the\n`privatecatalogproducer.catalogTargets.associate` permission is checked on\nthe target resource.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          filter: Schema.optionalKey(Schema.String),
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          assetType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The type of the product asset, which cannot be changed after the\nproduct is created. It supports the values\n`google.deploymentmanager.Template` and\n`google.cloudprivatecatalog.ListingOnly`. Other values will be\nrejected by the server. Read only after creation.\n\nThe following fields or resource types have different validation rules\nunder each `asset_type` values:\n\n* Product.display_metadata has different validation schema for each\nasset type value. See its comment for details.\n* Version resource isn't allowed to be added under the\n`google.cloudprivatecatalog.ListingOnly` type.",
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the product was created.',
            }),
          ),
          displayMetadata: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'The user-supplied display metadata to describe the product.\nThe JSON schema of the metadata differs by Product.asset_type.\nWhen the type is `google.deploymentmanager.Template`, the schema is as\nfollows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\nrequired:\n- name\n- description\nadditionalProperties: false\n\n```\n\nWhen the asset type is `google.cloudprivatecatalog.ListingOnly`, the schema\nis as follows:\n\n```\n"$schema": http://json-schema.org/draft-04/schema#\ntype: object\nproperties:\n  name:\n    type: string\n    minLength: 1\n    maxLength: 64\n  description:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  tagline:\n    type: string\n    minLength: 1\n    maxLength: 100\n  support_info:\n    type: string\n    minLength: 1\n    maxLength: 2048\n  creator:\n    type: string\n    minLength: 1\n    maxLength: 100\n  documentation:\n    type: array\n    items:\n      type: object\n      properties:\n        url:\n          type: string\n          pattern:\n          "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\n        title:\n          type: string\n          minLength: 1\n          maxLength: 64\n        description:\n          type: string\n          minLength: 1\n          maxLength: 2048\n  signup_url:\n    type: string\n    pattern:\n    "^(https?)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]"\nrequired:\n- name\n- description\n- signup_url\nadditionalProperties: false\n```',
            }),
          ),
          iconUri: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Output only. The public accessible URI of the icon uploaded by\nPrivateCatalogProducer.UploadIcon.\n\nIf no icon is uploaded, it will be the default icon's URI.",
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The resource name of the product in the format\n`catalogs/{catalog_id}/products/a-z*[a-z0-9]'.\n\nA unique identifier for the product under a catalog, which cannot\nbe changed after the product is created. The final\nsegment of the name must between 1 and 256 characters in length.",
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the product was last updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ParentVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          pageSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pageToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ParentVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          parent: Schema.String,
          asset: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'Output only. The asset which has been validated and is ready to be\nprovisioned. See Version.original_asset for the schema.',
            }),
          ),
          createTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the version was created.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The user-supplied description of the version. Maximum of 256 characters.',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Required. The resource name of the version, in the format\n`catalogs/{catalog_id}/products/{product_id}/versions/a-z*[a-z0-9]'.\n\nA unique identifier for the version under a product, which can't\nbe changed after the version is created. The final segment of the name must\nbetween 1 and 63 characters in length.",
            }),
          ),
          originalAsset: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Unknown.annotate({ description: 'Properties of the object.' }),
            ).annotate({
              description:
                'The user-supplied asset payload. The maximum size of the payload is 2MB.\nThe JSON schema of the payload is defined as:\n\n```\ntype: object\nproperties:\n  mainTemplate:\n    type: string\n    description: The file name of the main template and name prefix of\n    schema file. The content of the main template should be set in the\n    imports list. The schema file name is expected to be\n    <mainTemplate>.schema in the imports list. required: true\n  imports:\n    type: array\n    description: Import template and schema file contents. Required to have\n    both <mainTemplate> and <mainTemplate>.schema files. required: true\n    minItems: 2\n    items:\n      type: object\n      properties:\n        name:\n          type: string\n        content:\n          type: string\n```',
            }),
          ),
          updateTime: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Output only. The time when the version was last updated.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ProductIconsUpload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          product: Schema.String,
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The raw icon bytes user-supplied to be uploaded to the product. The format\nof the icon can only be PNG or JPEG. The minimum allowed dimensions are\n130x130 pixels and the maximum dimensions are 10000x10000 pixels.\nRequired.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1beta1ResourceGetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          'options.requestedPolicyVersion': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceSetIamPolicy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          policy: Schema.optionalKey(
            GoogleIamV1PolicySchema.annotate({
              description:
                'REQUIRED: The complete policy to be applied to the `resource`. The size of\nthe policy is limited to a few 10s of KB. An empty policy is a\nvalid policy but certain Cloud Platform services (such as Projects)\nmight reject them.',
            }),
          ),
          updateMask: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'OPTIONAL: A FieldMask specifying which fields of the policy to modify. Only\nthe fields in the mask will be modified. If no mask is provided, the\nfollowing default mask is used:\npaths: "bindings, etag"\nThis field is only used by Cloud IAM.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1beta1ResourceTestIamPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literals(['json', 'media', 'proto']).pipe(
            Schema.withDecodingDefault(Effect.succeed('json')),
          ),
          key: Schema.optionalKey(Schema.String),
          access_token: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          oauth_token: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          resource: Schema.String,
          permissions: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The set of permissions to check for the `resource`. Permissions with\nwildcards (such as '*' or 'storage.*') are not allowed. For more\ninformation see\n[IAM Overview](https://cloud.google.com/iam/docs/overview#permissions).",
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
