import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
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
      userId: v.optional(v.pipe(v.string(), v.description('Email id of the user'))),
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
      userId: v.string(),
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
      userId: v.string(),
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
      etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'licensing#licenseAssignment'),
          v.description(
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          ),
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
      userId: v.string(),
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
      userId: v.string(),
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
      etags: v.optional(v.pipe(v.string(), v.description('ETag of the resource.'))),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'licensing#licenseAssignment'),
          v.description(
            'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
          ),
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
    v.object({
      productId: v.string(),
      skuId: v.string(),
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
      customerId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      productId: v.string(),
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
      customerId: v.string(),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
      ),
      pageToken: v.optional(v.string()),
    }),
  )
  .output(LicenseAssignmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
