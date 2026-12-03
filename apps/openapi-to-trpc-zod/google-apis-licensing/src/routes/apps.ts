import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmptySchema, LicenseAssignmentListSchema, LicenseAssignmentSchema } from '../components'

const t = initTRPC.create()

export const appsRouter = t.router({
  postAppsLicensingV1ProductProductIdSkuSkuIdUser: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        userId: z.string().meta({ description: 'Email id of the user' }).exactOptional(),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        userId: z.string(),
      }),
    )
    .output(LicenseAssignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        userId: z.string(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('licensing#licenseAssignment')
          .meta({
            description:
              'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          })
          .exactOptional(),
        productName: z
          .string()
          .meta({ description: 'Display Name of the product.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
        skuName: z
          .string()
          .meta({ description: 'Display Name of the sku of the product.' })
          .exactOptional(),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        userId: z.string(),
      }),
    )
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        userId: z.string(),
        etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
        kind: z
          .string()
          .default('licensing#licenseAssignment')
          .meta({
            description:
              'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          })
          .exactOptional(),
        productName: z
          .string()
          .meta({ description: 'Display Name of the product.' })
          .exactOptional(),
        selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
        skuName: z
          .string()
          .meta({ description: 'Display Name of the sku of the product.' })
          .exactOptional(),
      }),
    )
    .output(LicenseAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdSkuSkuIdUsers: t.procedure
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
        productId: z.string(),
        skuId: z.string(),
        customerId: z.string(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsLicensingV1ProductProductIdUsers: t.procedure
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
        productId: z.string(),
        customerId: z.string(),
        maxResults: z.int().min(1).max(1000).exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(LicenseAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
