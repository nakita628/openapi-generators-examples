import { os } from '@orpc/server'
import * as z from 'zod'
import { EmptySchema, LicenseAssignmentListSchema, LicenseAssignmentSchema } from '../components'

export const postAppsLicensingV1ProductProductIdSkuSkuIdUser = os
  .route({
    method: 'POST',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user',
    tags: ['licenseAssignments'],
    description: 'Assign a license.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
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
      userId: z.string().meta({ description: 'Email id of the user' }).exactOptional(),
    }),
  )
  .output(LicenseAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsLicensingV1ProductProductIdSkuSkuIdUserUserId = os
  .route({
    method: 'GET',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    tags: ['licenseAssignments'],
    description: "Get a specific user's license by product SKU.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
      userId: z.string(),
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
  .output(LicenseAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAppsLicensingV1ProductProductIdSkuSkuIdUserUserId = os
  .route({
    method: 'PUT',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    tags: ['licenseAssignments'],
    description: "Reassign a user's product SKU with a different SKU in the same product.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
      userId: z.string(),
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
      etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
      kind: z
        .string()
        .default('licensing#licenseAssignment')
        .meta({
          description:
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        })
        .exactOptional(),
      productName: z.string().meta({ description: 'Display Name of the product.' }).exactOptional(),
      selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
      skuName: z
        .string()
        .meta({ description: 'Display Name of the sku of the product.' })
        .exactOptional(),
    }),
  )
  .output(LicenseAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId = os
  .route({
    method: 'DELETE',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    tags: ['licenseAssignments'],
    description: 'Revoke a license.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
      userId: z.string(),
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
  .output(EmptySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId = os
  .route({
    method: 'PATCH',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
    tags: ['licenseAssignments'],
    description:
      "Reassign a user's product SKU with a different SKU in the same product. This method supports patch semantics.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
      userId: z.string(),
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
      etags: z.string().meta({ description: 'ETag of the resource.' }).exactOptional(),
      kind: z
        .string()
        .default('licensing#licenseAssignment')
        .meta({
          description:
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        })
        .exactOptional(),
      productName: z.string().meta({ description: 'Display Name of the product.' }).exactOptional(),
      selfLink: z.string().meta({ description: 'Link to this page.' }).exactOptional(),
      skuName: z
        .string()
        .meta({ description: 'Display Name of the sku of the product.' })
        .exactOptional(),
    }),
  )
  .output(LicenseAssignmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsLicensingV1ProductProductIdSkuSkuIdUsers = os
  .route({
    method: 'GET',
    path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/users',
    tags: ['licenseAssignments'],
    description: 'List all users assigned licenses for a specific product SKU.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
      skuId: z.string(),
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
      customerId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(LicenseAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsLicensingV1ProductProductIdUsers = os
  .route({
    method: 'GET',
    path: '/apps/licensing/v1/product/{productId}/users',
    tags: ['licenseAssignments'],
    description: 'List all users assigned licenses for a specific product SKU.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      productId: z.string(),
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
      customerId: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(LicenseAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
