import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmptySchema, LicenseAssignmentListSchema, LicenseAssignmentSchema } from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsLicensingV1ProductProductIdSkuSkuIdUser: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        userId: v.optional(v.pipe(v.string(), v.description('Email id of the user'))),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        userId: v.string(),
      }),
    )
    .output(LicenseAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        userId: v.string(),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'licensing#licenseAssignment'),
          v.description(
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          ),
        ),
        productName: v.optional(v.pipe(v.string(), v.description('Display Name of the product.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
        skuName: v.optional(
          v.pipe(v.string(), v.description('Display Name of the sku of the product.')),
        ),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        userId: v.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        userId: v.string(),
        etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
        kind: v.pipe(
          v.optional(v.string(), 'licensing#licenseAssignment'),
          v.description(
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          ),
        ),
        productName: v.optional(v.pipe(v.string(), v.description('Display Name of the product.'))),
        selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
        skuName: v.optional(
          v.pipe(v.string(), v.description('Display Name of the sku of the product.')),
        ),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUsers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        skuId: v.string(),
        customerId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdUsers: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        productId: v.string(),
        customerId: v.string(),
        maxResults: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        pageToken: v.optional(v.string()),
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
