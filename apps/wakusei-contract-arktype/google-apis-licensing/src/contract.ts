import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { EmptySchema, LicenseAssignmentListSchema, LicenseAssignmentSchema } from './components'

export const contract = {
  postAppsLicensingV1ProductProductIdSkuSkuIdUser: oc
    .route({
      method: 'POST',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user',
      tags: ['licenseAssignments'],
      description: 'Assign a license.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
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
        'userId?': type('string').describe('Email id of the user'),
      }),
    )
    .output(LicenseAssignmentSchema),
  getAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: oc
    .route({
      method: 'GET',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
      tags: ['licenseAssignments'],
      description: "Get a specific user's license by product SKU.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
        userId: type('string'),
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
    .output(LicenseAssignmentSchema),
  putAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: oc
    .route({
      method: 'PUT',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
      tags: ['licenseAssignments'],
      description: "Reassign a user's product SKU with a different SKU in the same product.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
        userId: type('string'),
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
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        ),
        'productName?': type('string').describe('Display Name of the product.'),
        'selfLink?': type('string').describe('Link to this page.'),
        'skuName?': type('string').describe('Display Name of the sku of the product.'),
      }),
    )
    .output(LicenseAssignmentSchema),
  deleteAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: oc
    .route({
      method: 'DELETE',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
      tags: ['licenseAssignments'],
      description: 'Revoke a license.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
        userId: type('string'),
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
  patchAppsLicensingV1ProductProductIdSkuSkuIdUserUserId: oc
    .route({
      method: 'PATCH',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/user/{userId}',
      tags: ['licenseAssignments'],
      description:
        "Reassign a user's product SKU with a different SKU in the same product. This method supports patch semantics.",
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
        userId: type('string'),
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
        'etags?': type('string').describe('ETag of the resource.'),
        'kind?': type('string').describe(
          'Identifies the resource as a LicenseAssignment, which is `licensing#licenseAssignment`.',
        ),
        'productName?': type('string').describe('Display Name of the product.'),
        'selfLink?': type('string').describe('Link to this page.'),
        'skuName?': type('string').describe('Display Name of the sku of the product.'),
      }),
    )
    .output(LicenseAssignmentSchema),
  getAppsLicensingV1ProductProductIdSkuSkuIdUsers: oc
    .route({
      method: 'GET',
      path: '/apps/licensing/v1/product/{productId}/sku/{skuId}/users',
      tags: ['licenseAssignments'],
      description: 'List all users assigned licenses for a specific product SKU.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
        skuId: type('string'),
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
        customerId: type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
      }),
    )
    .output(LicenseAssignmentListSchema),
  getAppsLicensingV1ProductProductIdUsers: oc
    .route({
      method: 'GET',
      path: '/apps/licensing/v1/product/{productId}/users',
      tags: ['licenseAssignments'],
      description: 'List all users assigned licenses for a specific product SKU.',
      successDescription: 'Successful response',
    })
    .input(
      type({
        productId: type('string'),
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
        customerId: type('string'),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'pageToken?': type('string'),
      }),
    )
    .output(LicenseAssignmentListSchema),
}
